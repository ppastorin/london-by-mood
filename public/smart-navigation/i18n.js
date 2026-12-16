(() => {
  const locale = new URLSearchParams(window.location.search).get("lang") === "it" ? "it" : "en";
  const english = {
    allCategories: "All",
    categorySelection: "{count} selected",
    noMatches: "No places match these filters. Try another place type or a wider distance.",
    fallbackPlace: "A place from the London Advanced collection.",
    currentLocation: "My current location",
    findingLocation: "Finding your current location…",
    currentLocationSelected: "Current location selected as the starting point.",
    currentLocationOutsideLondon: "Your current location appears to be outside London.",
    locationUnavailable: "Your location is unavailable. Check the browser permission and try again.",
    addToWalk: "Add to walk",
    removeFromWalk: "Remove from walk",
    stopLimit: "You can add up to {max} stops.",
    updatingItinerary: "Updating your walking itinerary…",
    itineraryReady: "Itinerary ready with {count} stops.",
    stopCount: "{count} of {max} stops",
    mobileStopCount: "{count} stops selected",
    moveEarlier: "Move {name} earlier",
    moveLater: "Move {name} later",
    moveEarlierShort: "Move earlier",
    moveLaterShort: "Move later",
    removeStop: "Remove {name}",
    remove: "Remove",
    routeCleared: "Route cleared. Choose a starting point and destination."
  };
  const italian = {
    allCategories: "Tutti",
    categorySelection: "{count} selezionati",
    noMatches: "Nessun luogo corrisponde ai filtri. Prova un altro tipo di luogo o una distanza maggiore.",
    mapPoint: "Punto sulla mappa {lat}, {lon}",
    startSelectedOnMap: "Punto di partenza selezionato sulla mappa.",
    destinationSelectedOnMap: "Destinazione selezionata sulla mappa.",
    placesLoaded: "{count} luoghi caricati.",
    mapSelectionCancelled: "Selezione sulla mappa annullata.",
    chooseStartOnMap: "Fai clic sulla mappa per scegliere il punto di partenza.",
    chooseDestinationOnMap: "Fai clic sulla mappa per scegliere la destinazione.",
    enterAddress: "Inserisci un indirizzo, una stazione o un CAP di Londra.",
    finding: "Ricerca di {query}…",
    startSelected: "Punto di partenza selezionato.",
    destinationSelected: "Destinazione selezionata.",
    start: "Partenza",
    destination: "Destinazione",
    calculatingRoute: "Calcolo del percorso a piedi…",
    routeReady: "Percorso pronto.",
    withinRoute: "Entro {distance} m dal percorso",
    fallbackPlace: "Un luogo della raccolta London Advanced.",
    showOnMap: "Mostra sulla mappa",
    info: "Informazioni ↗",
    loadingBikes: "Caricamento della disponibilità in tempo reale…",
    bikesAndSpaces: "{distance} m · {bikes} bici · {spaces} posti liberi",
    bikesUnavailable: "La disponibilità delle biciclette è temporaneamente non disponibile.",
    requestFailed: "Richiesta non riuscita ({status})",
    addressRequired: "Inserisci un indirizzo o un CAP di Londra",
    placeNotFound: "Non è stato possibile trovare questo luogo a Londra",
    outsideLondon: "La posizione sembra essere fuori Londra",
    routePointsLondon: "Entrambi i punti del percorso devono trovarsi a Londra",
    routingUnavailable: "Servizio di calcolo del percorso non disponibile",
    routingNotConfigured: "Il calcolo del percorso non è configurato",
    unreadableRoute: "Il servizio ha restituito una risposta non leggibile",
    noRoute: "Il servizio non ha restituito alcun percorso",
    chooseLondonStart: "Scegli un punto di partenza a Londra",
    currentLocation: "La mia posizione attuale",
    findingLocation: "Ricerca della posizione attuale…",
    currentLocationSelected: "Posizione attuale selezionata come punto di partenza.",
    currentLocationOutsideLondon: "La posizione attuale sembra essere fuori Londra.",
    locationUnavailable: "La posizione non è disponibile. Controlla il permesso del browser e riprova.",
    addToWalk: "Aggiungi al percorso",
    removeFromWalk: "Rimuovi dal percorso",
    stopLimit: "Puoi aggiungere fino a {max} tappe.",
    updatingItinerary: "Aggiornamento dell'itinerario a piedi…",
    itineraryReady: "Itinerario pronto con {count} tappe.",
    stopCount: "{count} tappe su {max}",
    mobileStopCount: "{count} tappe selezionate",
    moveEarlier: "Sposta {name} prima",
    moveLater: "Sposta {name} dopo",
    moveEarlierShort: "Sposta prima",
    moveLaterShort: "Sposta dopo",
    removeStop: "Rimuovi {name}",
    remove: "Rimuovi",
    routeCleared: "Percorso cancellato. Scegli un punto di partenza e una destinazione."
  };

  function t(key, variables = {}) {
    const template = locale === "it" ? italian[key] : english[key];
    if (!template) return key;
    return template.replace(/\{(\w+)\}/g, (_, name) => variables[name] ?? "");
  }

  function setText(selector, value) {
    const node = document.querySelector(selector);
    if (node) node.textContent = value;
  }

  function applyItalianInterface() {
    if (locale !== "it") return;
    document.documentElement.lang = "it-IT";
    document.title = "Navigazione intelligente | London Advanced";
    document.querySelector('meta[name="description"]')?.setAttribute("content", "Crea un percorso a piedi a Londra e trova luoghi interessanti nelle vicinanze.");
    document.querySelector(".brand")?.setAttribute("href", "https://www.londonadvanced.com/it/");

    const texts = [
      [".topbar div p", "Trasforma il tragitto in una scoperta"],
      [".topbar h1", "Navigazione intelligente"],
      [".dev-badge", "Dati in tempo reale"],
      ["#message", "Caricamento della raccolta London Advanced…"],
      ['label[for="start-query"]', "Punto di partenza"],
      ['button[data-search="start"]', "Cerca"],
      ["#start-choice", "Non selezionato"],
      ["#use-location", "Usa la mia posizione"],
      ["#pick-start", "Scegli sulla mappa"],
      ['label[for="end-query"]', "Destinazione"],
      ['button[data-search="end"]', "Cerca"],
      ["#end-choice", "Non selezionato"],
      ["#pick-end", "Scegli sulla mappa"],
      [".distance-filter legend", "Distanza dal percorso"],
      ["#category-label", "Luoghi da includere"],
      ["#category-count", "Tutti"],
      ["#route-button", "Calcola il percorso a piedi"],
      ["#bikes-title", "Santander Cycles nelle vicinanze"],
      ["#refresh-bikes", "Aggiorna"],
      ["#route-summary div:nth-of-type(1) small", "Percorso a piedi"],
      ["#route-summary div:nth-of-type(2) small", "Tempo stimato"],
      ["#route-summary div:nth-of-type(3) small", "Luoghi trovati"],
      ["#reset", "Cancella percorso"],
      [".itinerary-heading p", "Il tuo percorso"],
      ["#itinerary-title", "Itinerario a piedi"],
      ["#stop-count", "0 tappe su 9"],
      ["#itinerary-help", "Aggiungi fino a nove luoghi qui sotto. Verranno visitati nell'ordine indicato."],
      ["#navigate", "Naviga con Google Maps"],
      [".navigation-note", "Google Maps potrebbe modificare il percorso a piedi usando i dati di navigazione correnti."],
      ["#mobile-stop-count", "0 tappe selezionate"],
      ["#mobile-duration", "Percorso a piedi pronto"],
      ["#mobile-navigate", "Naviga"],
      [".results-title p", "Lungo il percorso"],
      [".results-title h2", "Deviazioni che meritano"],
      ["footer", "Dati cartografici © collaboratori OpenStreetMap. Percorsi © openrouteservice. Disponibilità biciclette © Transport for London."]
    ];
    for (const [selector, value] of texts) setText(selector, value);
    document.querySelectorAll("#start-query, #end-query").forEach((input) => input.setAttribute("placeholder", "Indirizzo, stazione o CAP"));
    document.querySelector(".controls")?.setAttribute("aria-label", "Ricerca percorso e filtri");
    document.querySelector("#map")?.setAttribute("aria-label", "Mappa interattiva del percorso");
  }

  function localizeError(value) {
    if (locale !== "it") return value;
    const exact = {
      "Enter a London address or postcode": t("addressRequired"),
      "We could not find that place in London": t("placeNotFound"),
      "That location appears to be outside London": t("outsideLondon"),
      "Both route points must be in London": t("routePointsLondon"),
      "All route points must be in London": "Tutti i punti del percorso devono trovarsi a Londra",
      "Route stops must be a list": "Le tappe del percorso devono essere un elenco",
      "A route can include up to 9 stops": "Un percorso può includere fino a 9 tappe",
      "Routing is not configured in this dev environment": t("routingNotConfigured"),
      "The routing service returned an unreadable response": t("unreadableRoute"),
      "The routing service returned no route": t("noRoute"),
      "Choose a London starting point": t("chooseLondonStart")
    };
    if (exact[value]) return exact[value];
    if (value.startsWith("Walking route service unavailable:")) return `${t("routingUnavailable")}: ${value.split(":").slice(1).join(":").trim()}`;
    if (value.startsWith("Request failed (")) return value.replace("Request failed", "Richiesta non riuscita");
    return value;
  }

  applyItalianInterface();
  window.SmartNavigationI18n = { locale, t, localizeError };
})();
