// Friend challenge pages of Turnle: turnle/challenge/ and turnle/play/ (see the comments in their index.html).
(function () {
  var T = {
    en: { title: "A friend challenges you!", answer: "Your friend answered your challenge!", open: "Open in Turnle", get: "▶ Get Turnle on Google Play", note: "Turnle is free on Android.", rules: "Same board, same shuffle. Fewer moves wins; on a tie, the faster one wins.", friend: "Friend", you: "You", moves: "moves", daily: "Daily picture", level: "level", modes: ["Pictures", "Shapes", "Rotate", "Blast", "Swap"],
      needs: "This challenge needs Turnle 1.0.28 or newer. If the game does not open, update it on Google Play and then open this link again.", update: "▶ Get or update it on Google Play" },
    fi: { title: "Kaveri haastaa sinut!", answer: "Kaverisi vastasi haasteeseesi!", open: "Avaa Turnlessa", get: "▶ Lataa Turnle Google Playsta", note: "Turnle on ilmainen Androidille.", rules: "Sama kenttä ja sama sekoitus. Vähemmän siirtoja voittaa, tasapelissä nopeampi.", friend: "Kaveri", you: "Sinä", moves: "siirtoa", daily: "Päivän kuva", level: "taso", modes: ["Kuvat", "Muodot", "Pyörittely", "Räjäytys", "Palanvaihto"],
      needs: "Tämä haaste vaatii Turnlen version 1.0.28 tai uudemman. Jos peli ei avaudu, päivitä se Google Playssa ja avaa tämä linkki sitten uudelleen.", update: "▶ Lataa tai päivitä Google Playssa" },
    sv: { title: "En vän utmanar dig!", answer: "Din vän har svarat på din utmaning!", open: "Öppna i Turnle", get: "▶ Hämta Turnle på Google Play", note: "Turnle är gratis för Android.", rules: "Samma bräde, samma blandning. Färre drag vinner; vid lika vinner den snabbare.", friend: "Vän", you: "Du", moves: "drag", daily: "Dagens bild", level: "nivå", modes: ["Bilder", "Former", "Rotera", "Spräng", "Byt plats"],
      needs: "Den här utmaningen kräver Turnle 1.0.28 eller nyare. Om spelet inte öppnas, uppdatera det på Google Play och öppna sedan länken igen.", update: "▶ Hämta eller uppdatera på Google Play" },
    de: { title: "Ein Freund fordert dich heraus!", answer: "Dein Freund hat deine Herausforderung angenommen!", open: "In Turnle öffnen", get: "▶ Turnle bei Google Play holen", note: "Turnle ist kostenlos für Android.", rules: "Gleiches Brett, gleiche Mischung. Weniger Züge gewinnen, bei Gleichstand der Schnellere.", friend: "Freund", you: "Du", moves: "Züge", daily: "Tagesbild", level: "Level", modes: ["Bilder", "Formen", "Drehen", "Sprengen", "Tauschen"],
      needs: "Diese Herausforderung braucht Turnle 1.0.28 oder neuer. Wenn sich das Spiel nicht öffnet, aktualisiere es bei Google Play und öffne diesen Link dann noch einmal.", update: "▶ Bei Google Play holen oder aktualisieren" },
    fr: { title: "Un ami te défie !", answer: "Ton ami a relevé ton défi !", open: "Ouvrir dans Turnle", get: "▶ Télécharger Turnle sur Google Play", note: "Turnle est gratuit sur Android.", rules: "Même plateau, même mélange. Le moins de coups gagne ; en cas d'égalité, le plus rapide.", friend: "Ami", you: "Toi", moves: "coups", daily: "Image du jour", level: "niveau", modes: ["Images", "Formes", "Rotation", "Explosion", "Échange"],
      needs: "Ce défi demande Turnle 1.0.28 ou une version plus récente. Si le jeu ne s'ouvre pas, mets-le à jour sur Google Play, puis ouvre à nouveau ce lien.", update: "▶ Télécharger ou mettre à jour sur Google Play" },
    es: { title: "¡Un amigo te reta!", answer: "¡Tu amigo respondió a tu reto!", open: "Abrir en Turnle", get: "▶ Descargar Turnle en Google Play", note: "Turnle es gratis para Android.", rules: "Mismo tablero, misma mezcla. Gana quien use menos movimientos; si empatan, el más rápido.", friend: "Amigo", you: "Tú", moves: "movimientos", daily: "Imagen del día", level: "nivel", modes: ["Imágenes", "Formas", "Girar", "Explosión", "Intercambio"],
      needs: "Este reto necesita Turnle 1.0.28 o una versión más nueva. Si el juego no se abre, actualízalo en Google Play y vuelve a abrir este enlace.", update: "▶ Descargar o actualizar en Google Play" },
    it: { title: "Un amico ti sfida!", answer: "Il tuo amico ha risposto alla tua sfida!", open: "Apri in Turnle", get: "▶ Scarica Turnle da Google Play", note: "Turnle è gratis per Android.", rules: "Stesso tabellone, stesso mescolamento. Vince chi usa meno mosse; a parità, il più veloce.", friend: "Amico", you: "Tu", moves: "mosse", daily: "Immagine del giorno", level: "livello", modes: ["Immagini", "Forme", "Ruota", "Esplosione", "Scambio"],
      needs: "Questa sfida richiede Turnle 1.0.28 o una versione più recente. Se il gioco non si apre, aggiornalo su Google Play e poi apri di nuovo questo link.", update: "▶ Scarica o aggiorna su Google Play" },
    pt: { title: "Um amigo te desafia!", answer: "Seu amigo respondeu ao seu desafio!", open: "Abrir no Turnle", get: "▶ Baixe o Turnle no Google Play", note: "Turnle é grátis para Android.", rules: "Mesmo tabuleiro, mesma mistura. Vence quem usar menos movimentos; no empate, o mais rápido.", friend: "Amigo", you: "Você", moves: "movimentos", daily: "Imagem do dia", level: "fase", modes: ["Imagens", "Formas", "Girar", "Explosão", "Troca"],
      needs: "Este desafio precisa do Turnle 1.0.28 ou mais novo. Se o jogo não abrir, atualize-o no Google Play e abra este link de novo.", update: "▶ Baixar ou atualizar no Google Play" },
    nl: { title: "Een vriend daagt je uit!", answer: "Je vriend heeft je uitdaging beantwoord!", open: "Openen in Turnle", get: "▶ Download Turnle via Google Play", note: "Turnle is gratis voor Android.", rules: "Hetzelfde bord, dezelfde schudding. Minder zetten wint; bij gelijkspel wint de snelste.", friend: "Vriend", you: "Jij", moves: "zetten", daily: "Afbeelding van de dag", level: "level", modes: ["Plaatjes", "Vormen", "Draaien", "Knallen", "Wisselen"],
      needs: "Deze uitdaging heeft Turnle 1.0.28 of nieuwer nodig. Als het spel niet opent, werk het dan bij via Google Play en open deze link opnieuw.", update: "▶ Downloaden of bijwerken via Google Play" },
    pl: { title: "Znajomy rzuca ci wyzwanie!", answer: "Znajomy odpowiedział na twoje wyzwanie!", open: "Otwórz w Turnle", get: "▶ Pobierz Turnle z Google Play", note: "Turnle jest darmowe na Androida.", rules: "Ta sama plansza i to samo pomieszanie. Wygrywa mniej ruchów, przy remisie szybszy.", friend: "Znajomy", you: "Ty", moves: "ruchów", daily: "Obrazek dnia", level: "poziom", modes: ["Obrazki", "Kształty", "Obracanie", "Wybuch", "Zamiana"],
      needs: "To wyzwanie wymaga Turnle 1.0.28 lub nowszej wersji. Jeśli gra się nie otworzy, zaktualizuj ją w Google Play, a potem otwórz ten link ponownie.", update: "▶ Pobierz lub zaktualizuj w Google Play" },
    tr: { title: "Bir arkadaşın meydan okuyor!", answer: "Arkadaşın meydan okumana yanıt verdi!", open: "Turnle'da aç", get: "▶ Turnle'ı Google Play'den indir", note: "Turnle Android'de ücretsiz.", rules: "Aynı tahta, aynı karıştırma. Daha az hamle kazanır; beraberlikte daha hızlı olan kazanır.", friend: "Arkadaş", you: "Sen", moves: "hamle", daily: "Günün resmi", level: "seviye", modes: ["Resimler", "Şekiller", "Döndür", "Patlat", "Değiştir"],
      needs: "Bu meydan okuma için Turnle 1.0.28 veya daha yeni bir sürüm gerekiyor. Oyun açılmazsa Google Play'den güncelle, sonra bu bağlantıyı yeniden aç.", update: "▶ Google Play'den indir veya güncelle" }
  };
  var lang = ((navigator.language || "en").slice(0, 2)).toLowerCase();
  var t = T[lang] || T.en;
  document.documentElement.lang = T[lang] ? lang : "en";

  var params = new URLSearchParams(location.search);
  var code = params.get("c") || "";
  var picture = params.get("p") || "";
  // Nicknames of the challenger (n, the result in the code's From) and of the friend who answered (r).
  function name(x) { return (x || "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, 16); }
  var fromName = name(params.get("n"));
  var replyName = name(params.get("r"));
  var f = code.split(".").map(function (x) { return parseInt(x, 10); });
  var valid = /^[0-9.\-]+$/.test(code) && (f.length === 11 || f.length === 14) && f[0] === 1;

  function set(id, text) { document.getElementById(id).textContent = text; }
  function time(s) { s = Math.max(0, s | 0); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  function score(m, s) { return m + " " + t.moves + " · " + time(s); }

  set("title", t.title);
  set("rules", t.rules);
  set("open", t.open);
  // turnle/play/: challenges that need Turnle 1.0.28 or newer. Older versions do not open turnle://play.
  var host = document.body.getAttribute("data-host") || "challenge";
  var newOnly = host === "play";
  set("get", newOnly ? t.update : t.get);
  set("note", newOnly ? t.needs : t.note);

  var query = "c=" + encodeURIComponent(code) + (picture ? "&p=" + encodeURIComponent(picture) : "") +
    (fromName ? "&n=" + encodeURIComponent(fromName) : "") + (replyName ? "&r=" + encodeURIComponent(replyName) : "");
  var play = "https://play.google.com/store/apps/details?id=com.nextstepgames.turnle";
  if (valid) {
    var answer = f.length === 14 && f[11] >= 0;
    var mode = t.modes[f[2]] || "";
    var what = f[1] === 1 ? t.daily + " #" + f[4] + (f[2] === 4 ? " · " + mode : "") : mode + " " + f[3] + "×" + f[3] + (f[2] === 2 || f[2] === 4 ? "" : " · " + t.level + " " + f[4]);
    set("what", what);
    if (answer) {
      set("title", t.answer);
      set("score", t.you + ": " + score(f[8], f[9]) + "  ·  " + (replyName || t.friend) + ": " + score(f[11], f[12]));
    } else if (f[8] >= 0) {
      set("score", (fromName || t.friend) + ": " + score(f[8], f[9]));
    }
    play += "&referrer=" + encodeURIComponent(query);
    document.getElementById("get").href = play;
    var isAndroid = /android/i.test(navigator.userAgent);
    var open = document.getElementById("open");
    if (isAndroid) {
      // Android: the game opens with the challenge; Chrome goes to Google Play (with the challenge) when it is not
      // installed, or when the installed version is too old for this address (turnle/play/).
      open.href = "intent://" + host + "?" + query + "#Intent;scheme=turnle;package=com.nextstepgames.turnle;S.browser_fallback_url=" + encodeURIComponent(play) + ";end";
    } else {
      open.href = "turnle://" + host + "?" + query;
      open.style.display = "none";
    }
  } else {
    document.getElementById("open").style.display = "none";
  }
})();
