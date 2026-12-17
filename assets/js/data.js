/* Dati del sito — aggiornati al 17 dicembre 2026.
   Fonti: ACN, EUR-Lex, Normattiva, Gazzetta Ufficiale, Senato, Camera. */
window.SITE_DATA = {

  /* ---------------- SETTORI NIS2 ---------------- */
  sectors: [
    {
      id: "s-energia", name: "Energia", group: "alta",
      summary: "Imprese e gestori che producono, trasportano, distribuiscono e forniscono energia. Include cinque sottosettori.",
      tags: ["Energia elettrica", "Teleriscaldamento e raffrescamento", "Petrolio", "Gas", "Idrogeno"],
      note: "19 tipologie di soggetto · grandi imprese essenziali, medie importanti."
    },
    {
      id: "s-trasporti", name: "Trasporti", group: "alta",
      summary: "Operatori di trasporto aereo, ferroviario, per vie d'acqua e su strada, inclusi aeroporti, porti e controllo del traffico.",
      tags: ["Aereo", "Ferroviario", "Vie d'acqua", "Su strada"],
      note: "10 tipologie di soggetto · infrastrutture e servizi di trasporto."
    },
    {
      id: "s-banche", name: "Settore bancario", group: "alta",
      summary: "Enti creditizi. Per questo settore si applica il regolamento DORA come normativa settoriale specifica.",
      tags: ["Enti creditizi", "DORA lex specialis"],
      note: "Si applica il Regolamento (UE) 2022/2554 (DORA)."
    },
    {
      id: "s-mercati", name: "Infrastrutture dei mercati finanziari", group: "alta",
      summary: "Gestori delle sedi di negoziazione e controparti centrali. Anche qui DORA è la normativa settoriale specifica.",
      tags: ["Sedi di negoziazione", "Controparti centrali", "DORA lex specialis"],
      note: "Si applica il Regolamento (UE) 2022/2554 (DORA)."
    },
    {
      id: "s-sanita", name: "Settore sanitario", group: "alta",
      summary: "Prestatori di assistenza sanitaria, laboratori di riferimento UE, ricerca e fabbricazione di medicinali e dispositivi medici critici.",
      tags: ["Assistenza sanitaria", "Laboratori di riferimento UE", "Ricerca medicinali", "Farmaceutica", "Dispositivi medici critici"],
      note: "5 tipologie di soggetto · inclusi ospedali e ASL."
    },
    {
      id: "s-acqua-potabile", name: "Acqua potabile", group: "alta",
      summary: "Fornitori e distributori di acqua destinata al consumo umano.",
      tags: ["Fornitura idrica"],
      note: "1 tipologia di soggetto."
    },
    {
      id: "s-acque-reflue", name: "Acque reflue", group: "alta",
      summary: "Soggetti che gestiscono raccolta, smaltimento e trattamento delle acque reflue urbane.",
      tags: ["Raccolta", "Smaltimento", "Trattamento"],
      note: "1 tipologia di soggetto."
    },
    {
      id: "s-infra-digitali", name: "Infrastrutture digitali", group: "alta",
      summary: "Fornitori di servizi digitali e di comunicazione su cui poggia internet: cloud, data center, DNS, CDN, servizi fiduciari.",
      tags: ["IXP", "Fornitori DNS", "Registri TLD", "Cloud", "Data center", "CDN", "Servizi fiduciari", "Reti e servizi di comunicazione elettronica"],
      note: "9 tipologie di soggetto."
    },
    {
      id: "s-ict-b2b", name: "Gestione dei servizi ICT (B2B)", group: "alta",
      summary: "Fornitori di servizi gestiti (MSP) e di servizi di sicurezza gestiti (MSSP) che lavorano per altre imprese.",
      tags: ["MSP", "MSSP", "Servizi gestiti"],
      note: "2 tipologie di soggetto."
    },
    {
      id: "s-spazio", name: "Spazio", group: "alta",
      summary: "Operatori di infrastrutture e servizi spaziali a terra che forniscono servizi essenziali.",
      tags: ["Infrastrutture spaziali", "Servizi a terra"],
      note: "1 tipologia di soggetto."
    },
    {
      id: "s-pa", name: "Pubblica amministrazione", group: "alta",
      summary: "Amministrazioni centrali, regionali e locali, incluse città metropolitane, comuni sopra i 100.000 abitanti, capoluoghi di regione e ASL.",
      tags: ["Amministrazioni centrali", "Regioni", "Comuni", "ASL", "Città metropolitane"],
      note: "Nel decreto italiano è nell'Allegato III; ACN la conta tra gli 11 settori altamente critici."
    },
    {
      id: "s-postali", name: "Servizi postali e di corriere", group: "critica",
      summary: "Fornitori di servizi postali e di corriere.",
      tags: ["Servizi postali", "Corriere"],
      note: "1 tipologia di soggetto."
    },
    {
      id: "s-rifiuti", name: "Gestione dei rifiuti", group: "critica",
      summary: "Imprese che si occupano della gestione dei rifiuti, escluse quelle che svolgono solo attività di raccolta non pericolosi.",
      tags: ["Rifiuti", "Trattamento", "Smaltimento"],
      note: "1 tipologia di soggetto."
    },
    {
      id: "s-chimiche", name: "Sostanze chimiche", group: "critica",
      summary: "Imprese che fabbricano, producono e distribuiscono sostanze chimiche.",
      tags: ["Fabbricazione", "Produzione", "Distribuzione"],
      note: "1 tipologia di soggetto."
    },
    {
      id: "s-alimenti", name: "Alimenti", group: "critica",
      summary: "Imprese che producono, trasformano e distribuiscono alimenti, compresa la catena del freddo.",
      tags: ["Produzione", "Trasformazione", "Distribuzione"],
      note: "1 tipologia di soggetto."
    },
    {
      id: "s-fabbricazione", name: "Fabbricazione", group: "critica",
      summary: "Produzione di dispositivi medici, elettronica, apparecchiature elettriche, macchinari, autoveicoli e altri mezzi di trasporto.",
      tags: ["Dispositivi medici", "Elettronica", "Apparecchiature elettriche", "Macchinari", "Autoveicoli", "Altri mezzi di trasporto"],
      note: "6 tipologie di soggetto."
    },
    {
      id: "s-servizi-digitali", name: "Fornitori di servizi digitali", group: "critica",
      summary: "Mercati online, motori di ricerca online e piattaforme di servizi di social network.",
      tags: ["Mercati online", "Motori di ricerca", "Social network"],
      note: "3 tipologie di soggetto."
    },
    {
      id: "s-ricerca", name: "Ricerca", group: "critica",
      summary: "Organizzazioni di ricerca, comprese quelle che svolgono attività di ricerca e sviluppo.",
      tags: ["Organizzazioni di ricerca", "Università e centri di ricerca"],
      note: "1 tipologia di soggetto."
    }
  ],

  /* ---------------- NORMATIVA UE ---------------- */
  euLaws: [
    {
      id: "eu-nis2", short: "NIS2", title: "Direttiva NIS2 — sicurezza di reti e sistemi informativi",
      ref: "Direttiva (UE) 2022/2555 · 14 dicembre 2022",
      status: "In vigore · recepimento entro il 17 ottobre 2024", statusType: "in-force",
      summary: "Alza il livello comune di cybersicurezza nell'UE. Sostituisce la direttiva NIS1 e amplia settori e soggetti coinvolti.",
      points: [
        "Obblighi di gestione del rischio e misure tecniche, operative e organizzative.",
        "Notifica degli incidenti significativi e obblighi lungo la catena di fornitura.",
        "Responsabilità dei vertici e sanzioni amministrative efficaci e dissuasive.",
        "Abroga la direttiva (UE) 2016/1148 (NIS1)."
      ],
      link: "https://eur-lex.europa.eu/eli/dir/2022/2555/oj/ita",
      linkLabel: "Testo su EUR-Lex"
    },
    {
      id: "eu-cer", short: "CER", title: "Direttiva CER — resilienza dei soggetti critici",
      ref: "Direttiva (UE) 2022/2557 · 14 dicembre 2022",
      status: "In vigore · recepimento entro il 17 ottobre 2024", statusType: "in-force",
      summary: "Protegge la continuità dei servizi essenziali da incidenti di natura fisica (non solo informatica).",
      points: [
        "Obblighi di prevenzione, protezione, risposta e ripristino per i soggetti critici.",
        "Strategia nazionale di resilienza e individuazione dei soggetti critici.",
        "Vigilanza e cooperazione transfrontaliera tra Stati membri."
      ],
      link: "https://eur-lex.europa.eu/eli/dir/2022/2557/oj/ita",
      linkLabel: "Testo su EUR-Lex"
    },
    {
      id: "eu-dora", short: "DORA", title: "DORA — resilienza operativa digitale del settore finanziario",
      ref: "Regolamento (UE) 2022/2554 · 14 dicembre 2022",
      status: "Applicabile dal 17 gennaio 2025", statusType: "in-force",
      summary: "Normativa settoriale specifica per banche, assicurazioni, mercati e fornitori ICT del settore finanziario.",
      points: [
        "Gestione del rischio ICT e notifica degli incidenti gravi.",
        "Test di resilienza operativa digitale.",
        "Regole sui contratti con fornitori ICT e vigilanza sui fornitori critici."
      ],
      link: "https://eur-lex.europa.eu/eli/reg/2022/2554/oj/ita",
      linkLabel: "Testo su EUR-Lex"
    },
    {
      id: "eu-cra", short: "CRA", title: "Cyber Resilience Act — sicurezza dei prodotti con elementi digitali",
      ref: "Regolamento (UE) 2024/2847 · 23 ottobre 2024",
      status: "In vigore · obblighi di segnalazione dall'11 settembre 2026 · applicazione generale dall'11 dicembre 2027", statusType: "upcoming",
      summary: "Fissa requisiti di cybersicurezza per hardware e software immessi sul mercato UE, lungo tutto il ciclo di vita.",
      points: [
        "Obblighi per i fabbricanti su progettazione sicura, vulnerabilità e aggiornamenti.",
        "Segnalazione di vulnerabilità sfruttate attivamente e incidenti gravi (art. 14) dal 11 settembre 2026.",
        "Applicazione generale dal 11 dicembre 2027; capitolo sugli organismi di valutazione dal 11 giugno 2026."
      ],
      link: "https://eur-lex.europa.eu/eli/reg/2024/2847/oj/ita",
      linkLabel: "Testo su EUR-Lex"
    },
    {
      id: "eu-solidarity", short: "Cyber Solidarity Act", title: "Regolamento sulla solidarietà cyber",
      ref: "Regolamento (UE) 2025/38 · 19 dicembre 2024",
      status: "In vigore dal 4 febbraio 2025", statusType: "in-force",
      summary: "Rafforza la capacità dell'UE di rilevare, prepararsi e rispondere a minacce e incidenti cyber su larga scala.",
      points: [
        "Sistema europeo di allerta: hub nazionali e transfrontalieri interconnessi.",
        "Meccanismo di emergenza cyber e riserva europea di fornitori affidabili.",
        "Meccanismo di revisione degli incidenti significativi."
      ],
      link: "https://eur-lex.europa.eu/eli/reg/2025/38/2025-01-15/ita",
      linkLabel: "Testo su EUR-Lex"
    },
    {
      id: "eu-csa", short: "Cybersecurity Act", title: "Cybersecurity Act — certificazione europea",
      ref: "Regolamento (UE) 2019/881 · 17 aprile 2019",
      status: "In vigore", statusType: "in-force",
      summary: "Istituisce il quadro europeo di certificazione della cybersicurezza e rafforza l'ENISA.",
      points: [
        "Schemi di certificazione dei prodotti e servizi ICT a livello UE.",
        "In Italia l'ACN opera come autorità nazionale di certificazione (NCCA) e OCSI."
      ],
      link: "https://eur-lex.europa.eu/eli/reg/2019/881/oj/ita",
      linkLabel: "Testo su EUR-Lex"
    },
    {
      id: "eu-ai", short: "AI Act", title: "AI Act — regolamento europeo sull'intelligenza artificiale",
      ref: "Regolamento (UE) 2024/1689 · 13 giugno 2024",
      status: "In vigore dal 1° agosto 2024 · applicazione a tappe", statusType: "in-force",
      summary: "Prima disciplina organica dell'UE sull'IA, con regole su trasparenza, uso responsabile e sistemi ad alto rischio.",
      points: [
        "Divieti e alfabetizzazione IA dal 2 febbraio 2025; modelli general-purpose dal 2 agosto 2025.",
        "Trasparenza e regole generali dal 2 agosto 2026.",
        "Sistemi ad alto rischio: dal 2 dicembre 2027 (Allegato III) e dal 2 agosto 2028 (Allegato I), dopo il Digital Omnibus (Reg. (UE) 2026/1744)."
      ],
      link: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj/ita",
      linkLabel: "Testo su EUR-Lex"
    },
    {
      id: "eu-gdpr", short: "GDPR", title: "GDPR — protezione dei dati personali",
      ref: "Regolamento (UE) 2016/679 · 27 aprile 2016",
      status: "Applicabile dal 25 maggio 2018", statusType: "in-force",
      summary: "Disciplina la protezione dei dati personali, con obblighi di sicurezza e notifica delle violazioni.",
      points: [
        "Notifica all'autorità di controllo delle violazioni di dati entro 72 ore.",
        "Principi di sicurezza, minimizzazione e responsabilizzazione (accountability)."
      ],
      link: "https://eur-lex.europa.eu/eli/reg/2016/679/oj/ita",
      linkLabel: "Testo su EUR-Lex"
    },
    {
      id: "eu-eidas", short: "eIDAS 2", title: "eIDAS 2 — identità e servizi fiduciari digitali",
      ref: "Regolamento (UE) 2024/1183 · 11 aprile 2024",
      status: "In vigore dal 20 maggio 2024", statusType: "in-force",
      summary: "Aggiorna il quadro europeo per l'identità digitale e introduce il portafoglio europeo di identità digitale (EUDI Wallet).",
      points: [
        "Gli Stati membri devono rendere disponibile un EUDI Wallet.",
        "Requisiti di sicurezza per servizi fiduciari e identificazione elettronica."
      ],
      link: "https://eur-lex.europa.eu/eli/reg/2024/1183/oj/ita",
      linkLabel: "Testo su EUR-Lex"
    }
  ],

  /* ---------------- NORMATIVA ITALIANA ---------------- */
  itLaws: [
    {
      id: "it-dl82", short: "D.L. 82/2021", title: "Istituzione dell'ACN e Perimetro di sicurezza cibernetica",
      ref: "Decreto-legge 14 giugno 2021, n. 82 · conv. con legge 4 agosto 2021, n. 109",
      status: "In vigore", statusType: "in-force",
      summary: "Crea l'Agenzia per la Cybersicurezza Nazionale e il Perimetro nazionale di sicurezza cibernetica.",
      points: [
        "Poteri dell'ACN su vigilanza, ispezione e sanzione.",
        "Obblighi per i soggetti del Perimetro e notifica degli incidenti.",
        "Coordinamento con il DIS e il Nucleo per la cybersicurezza."
      ],
      link: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto-legge:2021-06-14;82!vig=",
      linkLabel: "Testo su Normattiva"
    },
    {
      id: "it-dlgs65", short: "D.Lgs. 65/2018", title: "Recepimento della direttiva NIS1",
      ref: "Decreto legislativo 18 maggio 2018, n. 65",
      status: "In vigore · obblighi OSE e FSD mantenuti", statusType: "in-force",
      summary: "Ha recepito la prima direttiva NIS. Gli obblighi per operatori di servizi essenziali e fornitori di servizi digitali restano fermi.",
      points: [
        "ACN ricorda che gli obblighi NIS1 per OSE e FSD rimangono validi.",
        "Base su cui si innesta il nuovo impianto NIS2."
      ],
      link: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2018-05-18;65!vig=",
      linkLabel: "Testo su Normattiva"
    },
    {
      id: "it-l90", short: "Legge 90/2024", title: "Rafforzamento della cybersicurezza nazionale e reati informatici",
      ref: "Legge 28 giugno 2024, n. 90 · in vigore dal 17 luglio 2024",
      status: "In vigore", statusType: "in-force",
      summary: "Allarga gli obblighi di notifica degli incidenti a PA e sanità, rafforza i poteri dell'ACN e inasprisce le pene per i reati informatici.",
      points: [
        "Notifica al CSIRT Italia per PA centrali, regioni, comuni sopra 100.000 abitanti, ASL e trasporto pubblico: segnalazione entro 24 ore, notifica entro 72 ore.",
        "Segnalazioni ACN su vulnerabilità specifiche: interventi risolutivi entro 15 giorni, sanzioni da 25.000 a 125.000 euro.",
        "Misure su personale e funzionamento dell'ACN e modifiche al codice penale."
      ],
      link: "https://www.normattiva.it/eli/id/2024/07/02/24G00108/CONSOLIDATED",
      linkLabel: "Testo su Normattiva"
    },
    {
      id: "it-dlgs138", short: "D.Lgs. 138/2024", title: "Decreto NIS2 — attuazione della direttiva (UE) 2022/2555",
      ref: "Decreto legislativo 4 settembre 2024, n. 138 · in vigore dal 16 ottobre 2024",
      status: "In vigore", statusType: "in-force",
      summary: "Recepisce la NIS2 in Italia: 18 settori, ACN autorità nazionale competente e punto di contatto unico, 9 Ministeri come autorità di settore.",
      points: [
        "Registrazione annuale sulla piattaforma ACN dal 1° gennaio al 28 febbraio.",
        "Notifica incidenti significativi al CSIRT Italia: pre-notifica 24 ore, notifica 72 ore, relazione finale entro un mese.",
        "Soggetti essenziali e importanti; sanzioni allineate al GDPR; obblighi estesi all'intera infrastruttura ICT."
      ],
      link: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2024-09-04;138!vig=",
      linkLabel: "Testo su Normattiva"
    },
    {
      id: "it-dlgs134", short: "D.Lgs. 134/2024", title: "Decreto CER — resilienza dei soggetti critici",
      ref: "Decreto legislativo 4 settembre 2024, n. 134 · in vigore dal 18 ottobre 2024",
      status: "In vigore", statusType: "in-force",
      summary: "Attua la direttiva CER e rafforza la capacità di prevenzione, risposta e recupero dei soggetti critici da eventi fisici.",
      points: [
        "Individuazione dei soggetti critici e obblighi di resilienza.",
        "Strategia nazionale per la resilienza dei soggetti critici (2026).",
        "Vigilanza e collaborazione tra autorità competenti."
      ],
      link: "https://www.normattiva.it/eli/id/2024/09/23/24G00150/CONSOLIDATED",
      linkLabel: "Testo su Normattiva"
    },
    {
      id: "it-l101", short: "D.Lgs. 101/2018", title: "Adeguamento della normativa nazionale al GDPR",
      ref: "Decreto legislativo 10 agosto 2018, n. 101",
      status: "In vigore dal 19 settembre 2018", statusType: "in-force",
      summary: "Modifica il Codice in materia di protezione dei dati personali (D.Lgs. 196/2003) per allinearlo al GDPR.",
      points: [
        "Regole nazionali su trattamento dei dati, autorità di controllo e sanzioni.",
        "Si coordina con gli obblighi di sicurezza e notifica delle violazioni."
      ],
      link: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2018-08-10;101!vig=",
      linkLabel: "Testo su Normattiva"
    },
    {
      id: "it-l132", short: "Legge 132/2025", title: "Legge italiana sull'intelligenza artificiale",
      ref: "Legge 23 settembre 2025, n. 132 · in vigore dal 10 ottobre 2025",
      status: "In vigore · deleghe attuate con D.Lgs. 160/2026 e 179/2026", statusType: "in-force",
      summary: "Primo quadro nazionale organico sull'IA. Si applica in coerenza con l'AI Act e individua AgID e ACN come autorità nazionali.",
      points: [
        "Principi generali: trasparenza, proporzionalità, sicurezza, sorveglianza umana.",
        "Regole per sanità, lavoro, professioni, pubblica amministrazione e giustizia.",
        "Nuove fattispecie penali (es. deepfake) e deleghe al Governo."
      ],
      link: "https://www.gazzettaufficiale.it/eli/id/2025/09/25/25G00143/sg",
      linkLabel: "Testo in Gazzetta Ufficiale"
    },
    {
      id: "it-strategia", short: "Strategia Nazionale", title: "Strategia Nazionale di Cybersicurezza 2022–2026",
      ref: "Documento strategico · ACN",
      status: "In attuazione · 82 misure", statusType: "in-force",
      summary: "Definisce le priorità nazionali di cybersicurezza. Secondo l'audizione del Direttore ACN del 13 ottobre 2026 sono 82 le misure avviate.",
      points: [
        "Circa 526 milioni di euro da fondi strategici e oltre 400 milioni dal PNRR (dati ACN, ottobre 2026).",
        "Priorità a intelligenza artificiale, supercalcolo, ricerca e autonomia tecnologica."
      ],
      link: "https://www.acn.gov.it/portale/strategia-nazionale-di-cybersicurezza",
      linkLabel: "Pagina ACN"
    }
  ],

  /* ---------------- INSIGHT ACN (dic 2025 – nov 2026) ---------------- */
  insights: [
    {
      id: "acn-2025-12-05", date: "2025-12-05", dateLabel: "5 dicembre 2025",
      official: "Bruno Frattasi", role: "Direttore generale ACN",
      type: "Conferenza",
      venue: "II Conferenza Nazionale dell'ecosistema italiano di Cyber Capacity Building · Università LUISS Guido Carli, Roma",
      title: "Il capacity building come strumento di politica estera",
      summary: "Frattasi apre i lavori della conferenza organizzata con il MAECI. Al centro il rafforzamento della resilienza digitale dei Paesi partner, il sostegno alle imprese italiane di cybersicurezza e i programmi verso Ucraina, Balcani Occidentali e Africa.",
      quote: "Un evento di questo tenore conferma il ruolo centrale dell'Italia nel rafforzamento della resilienza digitale dei Paesi partner e nel sostegno all'internazionalizzazione delle imprese italiane specializzate in cybersicurezza.",
      quoteNote: "Sintesi dell'intervento pubblicata da ACN",
      data: [
        "1 milione di euro del MAECI destinato all'Amministrazione provinciale di Ternopil' (Ucraina) nel quadro del Meccanismo di Tallinn.",
        "Sessioni dedicate a Balcani Occidentali e continente africano."
      ],
      source: "https://www.acn.gov.it/portale/w/ii-conferenza-nazionale-dell-ecosistema-italiano-di-cyber-capacity-building",
      sourceLabel: "ACN — Comunicazione del 5 dicembre 2025"
    },
    {
      id: "acn-2026-10-13", date: "2026-10-14", dateLabel: "13 ottobre 2026 (pubbl. 14 ottobre)",
      official: "Andrea Quacivi", role: "Direttore generale ACN",
      type: "Audizione parlamentare",
      venue: "3ª Commissione permanente Affari esteri e difesa del Senato · disegno di legge n. 2028 sulla difesa nazionale",
      title: "«3.271 eventi cyber in nove mesi»: i numeri dell'Agenzia",
      summary: "Quacivi illustra l'evoluzione della minaccia, il ruolo del CSIRT Italia e gli investimenti in innovazione. Il dato sugli eventi cyber nei primi nove mesi del 2026 supera già tutto il 2025.",
      quote: "Nei primi nove mesi del 2026, lo CSIRT Italia ha rilevato 3.271 eventi cyber, a fronte dei 2.729 registrati nell'intero 2025. Di questi, 1.922 sono stati classificati come incidenti con impatto confermato e abbiamo ricevuto oltre 1.500 notifiche nell'ambito della NIS2.",
      quoteNote: "Andrea Quacivi, audizione al Senato",
      data: [
        "21.500 soggetti NIS in Italia, in grande maggioranza operatori privati.",
        "CSIRT Italia: 44.835 asset e servizi a rischio, quasi 72.000 comunicazioni di allertamento, 1.010 alert pubblicati.",
        "Scrutinio tecnologico: oltre 100 procedimenti conclusi e 45 vulnerabilità zero-day scoperte, 35 ad alta severità.",
        "Strategia nazionale: 82 misure avviate, circa 526 milioni di euro da fondi strategici e oltre 400 milioni dal PNRR."
      ],
      source: "https://www.acn.gov.it/portale/w/il-direttore-acn-andrea-quacivi-in-commissione-affari-esteri-e-difesa",
      sourceLabel: "ACN — Audizione in Commissione Affari esteri e Difesa"
    },
    {
      id: "acn-2026-10-28", date: "2026-10-28", dateLabel: "28 ottobre 2026",
      official: "Andrea Quacivi", role: "Direttore generale ACN",
      type: "Convegno",
      venue: "Assolombarda · «L'Architettura della Resilienza — Governance e prodotto: interdipendenze tra NIS2 e CRA», Milano",
      title: "«Il rischio cyber è un rischio d'impresa»",
      summary: "Quacivi apre i lavori degli stati generali sulla cybersecurity di Assolombarda insieme al presidente Alvise Biffi. Il tema: come NIS2 e Cyber Resilience Act si integrano lungo la filiera. Intervengono anche Milena Rizzi e Nicolò Rivetti di Val Cervo.",
      quote: "Il rischio cyber è un rischio d'impresa e la responsabilità della sua gestione non può essere delegata. La direttiva NIS 2 e il Cyber Resilience Act intervengono su due dimensioni complementari della sicurezza: quella delle organizzazioni e quella dei prodotti digitali. Il loro punto di incontro è la filiera. La resilienza si costruisce prima dell'incidente.",
      quoteNote: "Andrea Quacivi, Direttore generale ACN",
      data: [
        "Nei primi sei mesi del 2026, nelle province di Milano, Monza e Brianza, Lodi e Pavia: 612 eventi cyber e 703 vittime.",
        "300 incidenti con impatto confermato, in forte aumento rispetto ai 55 del primo semestre 2025.",
        "L'aumento degli incidenti rilevati è legato anche alla maggiore visibilità dovuta all'attuazione della NIS2."
      ],
      source: "https://www.acn.gov.it/portale/w/acn-e-assolombarda-insieme-per-la-resilienza-delle-aziende",
      sourceLabel: "ACN — ACN e Assolombarda insieme per la resilienza delle aziende"
    },
    {
      id: "acn-2026-11-05", date: "2026-11-05", dateLabel: "5 novembre 2026",
      official: "Andrea Quacivi", role: "Direttore generale ACN",
      type: "Audizione parlamentare",
      venue: "Commissione parlamentare di inchiesta sul sistema bancario, finanziario e assicurativo",
      title: "Attacchi cyber a banche e assicurazioni: la posta elettronica è il canale privilegiato",
      summary: "Quacivi illustra minaccia e prevenzione nei settori bancario e assicurativo, il ruolo dell'IA e la cooperazione con Banca d'Italia. Nel bancario prevalgono attacchi di criminalità informatica; nell'assicurativo quelli hacktivisti.",
      quote: "La minaccia cibernetica al comparto bancario e assicurativo è sempre più articolata e complessa e può produrre effetti sull'affidabilità dei servizi, la fiducia dei cittadini e più in generale sulla stabilità del sistema paese.",
      quoteNote: "Andrea Quacivi, audizione in Commissione d'inchiesta",
      data: [
        "168 eventi cyber rilevati tra banche (137) e assicurazioni (31), circa 15 al mese; 47 incidenti con impatto confermato.",
        "Prime cause: posta elettronica, credenziali sottratte in precedenza, vulnerabilità sfruttate.",
        "Bancario: 64% criminalità informatica, 32% hacktivisti, 4% soggetti interni. Assicurativo: 83% matrice hacktivista, quasi tutti DDoS.",
        "Quacivi: la collaborazione tra istituzioni e autorità, come ACN e Banca d'Italia, è essenziale."
      ],
      source: "https://www.acn.gov.it/portale/w/il-direttore-andrea-quacivi-in-audizione-presso-la-commissione-parlamentare-di-inchiesta-sul-sistema-bancario-finanziario-e-assicurativo",
      sourceLabel: "ACN — Audizione in Commissione d'inchiesta"
    },
    {
      id: "acn-2026-11-16", date: "2026-11-16", dateLabel: "16 novembre 2026",
      official: "Andrea Quacivi", role: "Direttore generale ACN",
      type: "Intervista",
      venue: "Corriere della Sera · intervista di Federico Fubini (15 novembre 2026)",
      title: "«L'offensiva cyber si è democratizzata»",
      summary: "Quacivi spiega come gli agenti di intelligenza artificiale abbiano reso gli attacchi più rapidi, scalabili e accessibili. Sottolinea anche il coordinamento tra gli attori della sicurezza nazionale.",
      quote: "L'AI ha accelerato alcune fasi. Gli attacchi sono diventati rapidi, scalabili e accessibili. Prima servivano tempi molto più lunghi e forti competenze; era molto costoso trovare delle vulnerabilità e procedere. Con pochi dollari in intelligenza artificiale gli attori malevoli possono agire.",
      quoteNote: "Andrea Quacivi, intervista al Corriere della Sera",
      data: [
        "Da giugno 2026 Quacivi dirige l'Agenzia, dopo la nomina del Consiglio dei ministri del 22 maggio 2026.",
        "Il Nucleo per la cybersicurezza si è riunito 26 volte nel 2026.",
        "Sui sistemi pubblici: classificazione di dati e servizi in ordinari, critici e strategici."
      ],
      source: "https://www.acn.gov.it/portale/web/guest/-/-l-offensiva-cyber-si-e-democratizzata.-con-l-ai-per-colpire-basta-una-spesa-di-pochi-dollari-",
      sourceLabel: "ACN — Intervista del 16 novembre 2026"
    },
    {
      id: "acn-2026-11-17", date: "2026-11-17", dateLabel: "17 novembre 2026",
      official: "Nunzia Ciardi", role: "Vice Direttrice generale ACN",
      type: "Intervista",
      venue: "La Repubblica · intervista di Giuliano Foschini (16 novembre 2026)",
      title: "«Essere consapevoli è il nostro primo filtro di protezione»",
      summary: "Ciardi analizza la minaccia ibrida, la manipolazione dell'opinione e i limiti di personale dell'Agenzia: 500 dipendenti contro oltre 1.800 del BSI tedesco. L'Europa è indietro sull'IA.",
      quote: "Essere consapevoli, e mi riferisco a tutti gli attori in scena, deve essere il nostro primo filtro di protezione.",
      quoteNote: "Nunzia Ciardi, intervista a La Repubblica",
      data: [
        "ACN: 500 dipendenti; BSI tedesco e omologa francese: oltre 1.800.",
        "Serve crescere in dimensione e strutturazione; l'IA rende gli attacchi molto più rapidi.",
        "Rischio principale in vista delle elezioni: manipolazione continua e sottile dell'opinione."
      ],
      source: "https://www.acn.gov.it/portale/web/guest/-/ciardi-l-italia-investa-di-piu-contro-gli-attacchi-cyber-",
      sourceLabel: "ACN — Intervista del 17 novembre 2026"
    },
    {
      id: "acn-2026-11-19", date: "2026-11-19", dateLabel: "19 novembre 2026",
      official: "Andrea Quacivi", role: "Direttore generale ACN",
      type: "Audizione parlamentare",
      venue: "Commissione Politiche dell'Unione europea del Senato · Relazioni sulla partecipazione dell'Italia all'UE",
      title: "Il quadro europeo: NIS2, CRA e i prossimi dossier",
      summary: "Quacivi fa il punto sulle norme UE di cybersecurity e sul ruolo di vigilanza dell'Agenzia. La legge di delegazione europea 2026 non contiene recepimenti cyber; è all'esame del Parlamento lo schema di decreto per adeguare l'ordinamento al CRA.",
      data: [
        "Schema di decreto legislativo CRA licenziato in via preliminare dal Consiglio dei ministri il 2 ottobre 2026.",
        "La NIS2 e i recepimenti precedenti erano passati per le leggi di delegazione europea 2022-2023 e 2025.",
        "Seguono dossier su digitale, IA, sanità e competenze; nuovo Cybersecurity Package."
      ],
      source: "https://webtv.senato.it/webtv/commissioni/relazione-programmatica-sulla-partecipazione-dellitalia-allue-il-2026-e-relazione-consuntiva-sulla",
      sourceLabel: "Senato — Registrazione dell'audizione del 19 novembre 2026"
    },
    {
      id: "acn-2026-11-25", date: "2026-11-27", dateLabel: "25–27 novembre 2026",
      official: "Funzionari ACN (D. Nardacci, S. Dutto, A. Marrama, D. Blasi, B. Tagliaferro, A. Rugo, L. Coletta, C. Ciccotelli, M. V. Cervellini, V. Lo Voi)", role: "Servizi e divisioni ACN",
      type: "Seminari",
      venue: "43ª Assemblea Nazionale ANCI · Veronafiere, Verona",
      title: "«Ottomila porte da proteggere»: la cybersicurezza dei Comuni",
      summary: "Tre giorni di stand e seminari ACN per sindaci, amministratori locali, segretari comunali e referenti IT. I funzionari trattano NIS2, cloud, crittografia post-quantistica, minacce, formazione e linee guida.",
      quote: "Proteggere le «8mila porte» delle amministrazioni locali significa rafforzare la tenuta complessiva dell'intero Sistema Paese.",
      quoteNote: "Sintesi pubblicata da ACN",
      data: [
        "NIS2: l'agenda degli adempimenti — Davide Nardacci (Servizio Regolazione, Divisione NIS e discipline unionali).",
        "Transizione post-quantum per i Comuni — Simone Dutto e Andrea Marrama (Servizio Crittografia).",
        "Sicurezza delle infrastrutture e del cloud — Alessio Rugo; Comunità NCC e finanziamenti — Ludovica Coletta.",
        "CSIRT Italia: pensare come un attaccante — Danilo Blasi e Biagio Tagliaferro; linee guida CAD e Legge 90/2024 — Claudio Ciccotelli.",
        "Fattore umano — Marco Valerio Cervellini; formazione «Ottomila porte da proteggere» — Valentina Lo Voi."
      ],
      source: "https://www.acn.gov.it/portale/w/anci-2026-termina-la-tre-giorni-di-acn-dedicata-alla-cybersicurezza-dei-comuni",
      sourceLabel: "ACN — Anci 2026, i seminari"
    }
  ]
};
