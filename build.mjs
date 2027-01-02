// Build-Skript für merkio.de – generiert statische, mehrsprachige Seiten
// aus EINER Quelle: /index.html (de), /en/index.html, /fr/index.html.
// Aufruf:  node build.mjs
// Inhalte stehen damit statisch im HTML (gut für Suchmaschinen UND KI-Crawler,
// die kein JavaScript ausführen), inkl. hreflang, canonical und JSON-LD.

import { writeFileSync, mkdirSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const ROOT = dirname(fileURLToPath(import.meta.url))
const SITE = 'https://merkio.de'
const YEAR = new Date().getFullYear()
const APK = 'https://github.com/achrista/merkio-web/releases/latest/download/merkio.apk'
const APP = 'https://app.merkio.de'
const PLAY = 'https://play.google.com/store/apps/details?id=com.merkio.app'

const LANGS = ['de', 'en', 'fr']
const pathFor = (l) => (l === 'de' ? '/' : `/${l}/`)
const OG_LOCALE = { de: 'de_DE', en: 'en_US', fr: 'fr_FR' }

/* ────────────────────────────── Inhalte ────────────────────────────── */
const C = {
  de: {
    title: 'merkio – Gemeinsame Einkaufs- & To-do-Listen in Echtzeit teilen',
    desc: 'merkio – teile Einkaufslisten, To-do-Listen, Notizen, Rezepte und Vorräte in Echtzeit mit Familie, WG oder Verein – mit Barcode-Scan. Kostenlos als Web-App im Browser (auch iPhone) oder als Android-App.',
    heroH1: 'Gemeinsame Listen,<br><span class="accent">in Echtzeit geteilt</span>',
    lead: '<strong class="lead-hook">Nie wieder etwas vergessen.</strong> Mit merkio organisierst du Einkäufe, Aufgaben und gemeinsame Projekte – in der Familie, der WG, im Verein oder einfach für dich selbst. Teile Listen mit anderen, verteile Aufgaben und behalte jederzeit den Überblick. So wird nichts mehr vergessen, nichts doppelt gekauft und das nächste Grillfest läuft entspannt.',
    btnWeb: 'Web-App öffnen',
    btnAndroid: 'Android-App (APK)',
    btnNoteWeb: 'Kostenlos · ohne Installation · auch für iPhone & iPad',
    btnNoteAndroid: 'Kostenlos · Android 7.0 oder neuer',
    playAlt: 'Jetzt bei Google Play',
    apkLink: 'oder APK direkt herunterladen',
    featuresTitle: 'Was merkio kann',
    shotsTitle: "So sieht merkio aus",
    shots: ["Abhaken – alle sehen es sofort", "Gemeinsam mit Familie, WG oder Verein", "Rezepte einlesen, Zutaten auf die Liste", "Wissen, was noch da ist", "Scannen statt tippen", "Aufgaben verteilen und erledigen", "Notizen für alles, was zählt", "Sortiert, wie dein Markt aufgebaut ist"],
    features: [
      { icon: '⚡', title: 'Echtzeit-Sync', desc: 'Hakt jemand einen Artikel ab, sehen es alle sofort – ohne Aktualisieren.' },
      { icon: '👨‍👩‍👧', title: 'Gruppen', desc: 'Lade Familie oder Mitbewohner per Einladungscode oder Link ein.' },
      { icon: '🍝', title: 'Rezepte', desc: 'Sammle Rezepte aus Links (Chefkoch, Instagram …), PDFs, Scans oder Fotos – sortiert nach Kategorie. Portionen wählen, und die Zutaten landen in der passenden Menge auf der Einkaufsliste.' },
      { icon: '📦', title: 'Vorrat', desc: 'Behalte im Blick, was im Gefrierschrank, in der Speis oder im Vereinslager ist: Bestand mit − und +, Orte wie „Schublade 2“, Haltbarkeitsdatum mit Ampel und Mindestbestand. Was fehlt, setzt du mit einem Tipp auf die Einkaufsliste.' },
      { icon: '🔎', title: 'Barcode-Scan', desc: 'Scanne Produkte mit der Kamera: merkio erkennt sie über Open Food Facts und schreibt einfach „Milch“ auf die Liste. Im Vorrat zum Einräumen und Entnehmen, im Supermarkt zum Abhaken.' },
      { icon: '🏪', title: 'Nach Markt sortiert', desc: 'Ordne Artikel Geschäften zu oder gruppiere nach Kategorien – deren Reihenfolge du per Ziehen an deinen Supermarkt anpasst. Oder du lässt die Liste einfach alphabetisch anzeigen.' },
      { icon: '🛒', title: 'Einkaufen mit Details', desc: 'Notiere zum Artikel ein Detail wie „die laktosefreie“, häng ein Foto an oder markiere ihn als dringend – dann steht er oben. Mit Preisen siehst du ungefähr, was der Einkauf kostet. Wiederkehrende Einkäufe speicherst du als Vorlage; die Liste teilst du als Text oder druckst sie aus.' },
      { icon: '✅', title: 'To-do-Listen', desc: 'Aufgaben mit Fälligkeit, Uhrzeit und Erinnerung, Wiederholung wie „jeden Dienstag“, Unteraufgaben, Prioritäten (A/B/C) und Zuständigkeit. Den Termin schreibst du einfach dazu: „Zahnarzt anrufen morgen 10 Uhr“. Die Ansicht „Heute“ zeigt, was ansteht. Kommt etwas dazwischen, legst du es mit einem Tipp auf morgen oder nächste Woche oder verschiebst es in eine andere Liste. Steht eine Telefonnummer dabei, rufst du direkt aus der Aufgabe an. Wiederkehrendes wie Müll oder Putzen wechselt auf Wunsch reihum zwischen euch. Die Suche findet alles wieder, auch in Notizen und Erledigtem.' },
      { icon: '🎙️', title: 'Schnell eingetragen', desc: 'Sag „Milch, zwei Liter Wasser und Eier“ – und drei Einträge stehen auf der Liste. Was ihr oft kauft, schlägt merkio beim Eintippen vor. Auf Android holt ein Widget deine Liste auf den Startbildschirm.' },
      { icon: '📝', title: 'Notizen', desc: 'Notizlisten mit frei formatierbarem Text – fett, kursiv, unterstrichen, Aufzählungen und Textfarben. Mit Rückgängig-Taste und Kategorien, nach denen du deine Notizen gruppierst.' },
      { icon: '📴', title: 'Offline-fähig', desc: 'Kein Empfang im Supermarkt? Die Android-App funktioniert auch offline – Änderungen werden automatisch synchronisiert, sobald du wieder online bist.' },
      { icon: '🌍', title: 'Mehrsprachig', desc: 'Komplett auf Deutsch, Englisch und Französisch – inkl. passender Supermärkte je Land.' },
      { icon: '🔔', title: 'Benachrichtigungen', desc: 'Wer etwas Neues auf die Einkaufsliste setzt, löst einen gebündelten Hinweis aus – Dringendes sofort. Kurze Nachrichten wie „Bin im Laden“ gehen an alle. Weist dir jemand eine Aufgabe zu, erfährst du es kurz darauf. Und ist eine Aufgabe erledigt, die du zugewiesen hast, auch. Auch im Browser, und in der Android-App erinnert merkio an Aufgaben zur gewünschten Uhrzeit.' },
      { icon: '🎁', title: 'Kostenlos', desc: 'merkio ist komplett kostenlos – ohne Werbung, ohne versteckte Kosten und ohne Abo. Einfach loslegen.' },
    ],
    usageTitle: 'So nutzt du merkio',
    web: {
      title: 'Web-App (im Browser)',
      desc: 'Sofort einsatzbereit auf Handy, Tablet und PC – ganz ohne Installation. Auch für iPhone und iPad.',
      steps: ['Öffne <code>app.merkio.de</code> in deinem Browser.', 'Konto anlegen, dann Gruppe erstellen oder per Code beitreten.', 'Optional über das Browser-Menü „Zum Startbildschirm hinzufügen“ – dann startet merkio wie eine echte App.'],
      installTitle: '📲 Als App auf dem Startbildschirm installieren',
      installIphone: '<strong>iPhone/iPad:</strong> <code>app.merkio.de</code> in <strong>Safari</strong> öffnen → Teilen-Symbol <span aria-hidden="true">⎋</span> (Quadrat mit Pfeil nach oben) antippen → „<strong>Zum Home-Bildschirm</strong>“ wählen → „Hinzufügen“. merkio erscheint dann mit eigenem Symbol wie eine normale App.',
      installAndroidBrowser: '<strong>Android (Browser):</strong> In Chrome das Menü <span aria-hidden="true">⋮</span> öffnen → „<strong>App installieren</strong>“ bzw. „Zum Startbildschirm hinzufügen“.',
      cta: 'Web-App öffnen',
    },
    android: {
      title: 'Android-App',
      desc: 'Native App bei Google Play – mit Push-Benachrichtigungen.',
      steps: ['Tippe auf „Jetzt bei Google Play“ und installiere merkio.', 'App öffnen, Konto anlegen, Gruppe erstellen oder beitreten – fertig.'],
      cta: 'APK herunterladen',
    },
    hint: '<strong>Hinweis:</strong> Beide Varianten nutzen dasselbe Konto und dieselben Listen – du kannst frei zwischen Web-App und Android-App wechseln. Die Android-App gibt es bei Google Play; wer möchte, kann sie auch direkt als APK herunterladen.',
    faqTitle: 'Häufige Fragen',
    faq: [
      { q: 'Wie kann ich eine Einkaufsliste in Echtzeit mit anderen teilen?', a: 'Erstelle in merkio eine Gruppe und lade Familie, Mitbewohner oder Vereinsmitglieder per Einladungscode oder Link ein. Jede Änderung – etwa ein abgehakter Artikel – erscheint sofort bei allen Mitgliedern, ganz ohne die Seite zu aktualisieren.' },
      { q: 'Ist merkio wirklich kostenlos?', a: 'Ja. merkio ist komplett kostenlos – ohne Werbung, ohne versteckte Kosten und ohne Abo.' },
      { q: 'Muss ich etwas installieren? Läuft merkio auf dem iPhone?', a: 'Nein, du kannst merkio als Web-App direkt im Browser nutzen – auf iPhone, iPad, Android und PC, ohne Installation. Für Android gibt es zusätzlich eine kostenlose native App.' },
      { q: 'Für wen ist merkio geeignet?', a: 'Für Familien, Wohngemeinschaften, Vereine und Teams – oder einfach für dich allein. Überall, wo Listen gemeinsam genutzt und Aufgaben verteilt werden.' },
      { q: 'Kann ich Einkaufslisten und To-do-Listen zusammen verwalten?', a: 'Ja. merkio bietet Einkaufslisten, To-do-Listen mit Fälligkeit, Erinnerung, Wiederholung, Unteraufgaben, Prioritäten (A/B/C) und Zuständigkeit, Notizlisten, eine Rezeptsammlung und Vorratslisten – alles an einem Ort.' },
      { q: 'Wie funktionieren die Rezepte?', a: 'Lege eine Rezeptliste an und füge Rezepte hinzu: per Link (z. B. Chefkoch oder Instagram), als PDF – auch gescannt –, Word- oder Textdatei, als Foto oder eingefügten Text. merkio liest Zutaten, Zubereitung und das Foto des Gerichts, ordnet das Rezept einer Kategorie zu und markiert die Herkunft, etwa „Familienrezept“. Im Rezept wählst du die Portionen und setzt die Zutaten mit einem Tipp auf die Einkaufsliste; in der Einkaufsliste geht dasselbe über „Rezept importieren“ – dort genügt auch nur der Name eines Gerichts.' },
      { q: 'Wie verwalte ich meinen Vorrat?', a: 'Lege eine Liste vom Typ „Vorrat“ an – zum Beispiel für den Gefrierschrank, die Speisekammer oder die Sportausrüstung eines Vereins. Jeder Artikel hat einen Bestand, den du mit − und + änderst, und optional einen Ort (z. B. „Schublade 2“), ein Haltbarkeitsdatum und einen Mindestbestand. Bald ablaufende Artikel werden farbig markiert, leere wandern in „Nicht vorrätig“, und mit einem Tipp landet ein Artikel auf der Einkaufsliste.' },
      { q: 'Wie funktioniert der Barcode-Scan – auch mit Produkten aus dem Ausland?', a: 'Tippe auf das Scan-Symbol und halte die Kamera auf den Strichcode. merkio sucht das Produkt in der weltweiten Datenbank Open Food Facts und trägt den allgemeinen Namen ein, etwa „Milch“ statt der genauen Sorte. Strichcodes (EAN) sind international, deshalb klappt das auch mit Produkten aus anderen Ländern. Kennt die Datenbank ein Produkt nicht, gibst du den Namen einmal ein – merkio merkt ihn sich für deine Gruppe. Die Kamerabilder werden nur auf deinem Gerät ausgewertet.' },
      { q: 'Ich nutze Microsoft To Do – kann ich meine Aufgaben mitnehmen?', a: 'Ja. Öffne die Web-App unter app.merkio.de und wähle in den Einstellungen „Aus Microsoft To Do übernehmen“. Nach der Anmeldung bei Microsoft übernimmt merkio deine Listen in eine Gruppe – mit Fälligkeit, Erinnerung, Wiederholung, Wichtigkeit und Schritten. merkio liest dabei nur, in Microsoft ändert sich nichts. Übernommen werden bis zu 50 Listen und 500 Aufgaben; bei mehr bleiben die ältesten weg. In der Android-App führt derselbe Punkt in den Einstellungen dorthin.' },
    ],
    footerBy: `© ${YEAR} merkio · Eine App von Arnulf Christa`,
    footerContact: 'Kontakt',
    footerImprint: 'Impressum',
    footerPrivacy: 'Datenschutz',
    footerLicenses: 'Lizenzen',
    footerTerms: 'Nutzungsbedingungen',
    langAria: 'Sprache',
    skipToApp: 'Zur Web-App',
  },
  en: {
    title: 'merkio – Share shopping & to-do lists in real time',
    desc: 'merkio – share shopping lists, to-do lists, notes, recipes and inventories in real time with family, flatmates or your club – with barcode scanning. Free as a web app in the browser (iPhone too) or as an Android app.',
    heroH1: 'Shared lists,<br><span class="accent">in real time</span>',
    lead: '<strong class="lead-hook">Never forget anything again.</strong> With merkio you organise your shopping, tasks and shared projects – for your family, your flat-share, your club or just for yourself. Share lists with others, divide up tasks and always keep track. That way nothing gets forgotten, nothing is bought twice, and the next barbecue stays relaxed.',
    btnWeb: 'Open web app',
    btnAndroid: 'Android app (APK)',
    btnNoteWeb: 'Free · no install · works on iPhone & iPad too',
    btnNoteAndroid: 'Free · Android 7.0 or newer',
    playAlt: 'Get it on Google Play',
    apkLink: 'or download the APK directly',
    featuresTitle: 'What merkio can do',
    shotsTitle: "See merkio in action",
    shots: ["Tick it off – everyone sees it instantly", "Together with family, flatmates or club", "Import recipes, add ingredients to the list", "Know what you have at home", "Scan instead of typing", "Share tasks and get them done", "Notes for everything that matters", "Sorted the way your store is laid out"],
    features: [
      { icon: '⚡', title: 'Real-time sync', desc: 'When someone checks off an item, everyone sees it instantly – no refresh needed.' },
      { icon: '👨‍👩‍👧', title: 'Groups', desc: 'Invite family or flatmates via invite code or link.' },
      { icon: '🍝', title: 'Recipes', desc: 'Collect recipes from links (recipe sites, Instagram …), PDFs, scans or photos – sorted by category. Choose the servings and the ingredients land on your shopping list in the right amounts.' },
      { icon: '📦', title: 'Inventory', desc: 'Keep track of what is in the freezer, the pantry or your club’s storeroom: stock with − and +, locations such as “Drawer 2”, best-before dates with a traffic light and a minimum stock. Add what is missing to the shopping list with one tap.' },
      { icon: '🔎', title: 'Barcode scan', desc: 'Scan products with the camera: merkio recognises them via Open Food Facts and simply writes “Milk” on the list. In the inventory to stock up and take out, in the supermarket to check items off.' },
      { icon: '🏪', title: 'Sorted by store', desc: 'Assign items to stores or group by category – and drag the categories into the order of your supermarket. Or simply show the list in alphabetical order.' },
      { icon: '🛒', title: 'Shopping with details', desc: 'Add a detail such as “the lactose-free one”, attach a photo or mark an item as urgent – it then moves to the top. With prices you see roughly what the shopping will cost. Save recurring shops as a template; share the list as text or print it.' },
      { icon: '✅', title: 'To-do lists', desc: 'Tasks with due date, time and reminder, repeats such as “every Tuesday”, subtasks, priorities (A/B/C) and assignees. Just type the date along with the task: “call the dentist tomorrow 10am”. The “Today” view shows what is coming up. If something gets in the way, one tap moves a task to tomorrow or next week, or you move it to another list. If it contains a phone number, you can call straight from the task. Recurring chores such as taking out the bins can take turns between you. And search finds everything again, including notes and completed items.' },
      { icon: '🎙️', title: 'Quick to add', desc: 'Say “milk, two litres of water and eggs” – and three items are on the list. merkio suggests what you often buy as you type. On Android, a widget puts your list on the home screen.' },
      { icon: '📝', title: 'Notes', desc: 'Notes lists with freely formatted text – bold, italic, underline, bullet lists and text colours. With an undo button and categories to group your notes by.' },
      { icon: '📴', title: 'Works offline', desc: 'No signal in the store? The Android app works offline too – changes sync automatically once you are back online.' },
      { icon: '🌍', title: 'Multilingual', desc: 'Fully available in German, English and French – including the right supermarkets per country.' },
      { icon: '🔔', title: 'Notifications', desc: 'When someone adds something new to the shopping list, you get one bundled alert – urgent items right away. Short messages such as “I’m at the store” go to everyone. When someone assigns you a task, you hear about it shortly after. The same goes when a task you assigned is done. Also in the browser, and in the Android app merkio reminds you of tasks at the time you choose.' },
      { icon: '🎁', title: 'Free', desc: 'merkio is completely free – no ads, no hidden costs and no subscription. Just get started.' },
    ],
    usageTitle: 'How to use merkio',
    web: {
      title: 'Web app (in the browser)',
      desc: 'Ready to use right away on phone, tablet and PC – no installation. Works on iPhone and iPad too.',
      steps: ['Open <code>app.merkio.de</code> in your browser.', 'Create an account, then create a group or join with a code.', 'Optionally choose “Add to Home Screen” in the browser menu – merkio then launches like a real app.'],
      installTitle: '📲 Install as an app on your home screen',
      installIphone: '<strong>iPhone/iPad:</strong> Open <code>app.merkio.de</code> in <strong>Safari</strong> → tap the share icon <span aria-hidden="true">⎋</span> (square with an arrow pointing up) → choose “<strong>Add to Home Screen</strong>” → “Add”. merkio then appears with its own icon like a regular app.',
      installAndroidBrowser: '<strong>Android (browser):</strong> In Chrome open the menu <span aria-hidden="true">⋮</span> → “<strong>Install app</strong>” or “Add to Home screen”.',
      cta: 'Open web app',
    },
    android: {
      title: 'Android app',
      desc: 'Native app on Google Play – with push notifications.',
      steps: ['Tap “Get it on Google Play” and install merkio.', 'Open the app, create an account, create or join a group – done.'],
      cta: 'Download APK',
    },
    hint: '<strong>Note:</strong> both versions use the same account and the same lists – switch freely between the web app and the Android app. The Android app is available on Google Play; you can also download the APK directly if you prefer.',
    faqTitle: 'Frequently asked questions',
    faq: [
      { q: 'How can I share a shopping list with others in real time?', a: 'Create a group in merkio and invite family, flatmates or club members via invite code or link. Every change – such as a checked-off item – appears instantly for all members, with no need to refresh.' },
      { q: 'Is merkio really free?', a: 'Yes. merkio is completely free – no ads, no hidden costs and no subscription.' },
      { q: 'Do I need to install anything? Does merkio work on iPhone?', a: 'No, you can use merkio as a web app right in your browser – on iPhone, iPad, Android and PC, with no installation. There is also a free native Android app.' },
      { q: 'Who is merkio for?', a: 'For families, flat-shares, clubs and teams – or just for yourself. Anywhere lists are shared and tasks are divided up.' },
      { q: 'Can I manage shopping lists and to-do lists together?', a: 'Yes. merkio offers shopping lists, to-do lists with due dates, reminders, repeats, subtasks, priorities (A/B/C) and assignees, notes lists, a recipe collection and inventory lists – all in one place.' },
      { q: 'How do recipes work?', a: 'Create a recipe list and add recipes: by link (e.g. a recipe site or Instagram), as a PDF – scans too –, Word or text file, as a photo or pasted text. merkio reads the ingredients, the preparation and the photo of the dish, files the recipe under a category and labels its origin, such as “Family recipe”. In the recipe you choose the servings and add the ingredients to a shopping list with one tap; in the shopping list the same works via “Import recipe” – there, just naming a dish is enough too.' },
      { q: 'How do I manage my inventory?', a: 'Create a list of the type “Inventory” – for example for the freezer, the pantry or a club’s sports equipment. Every item has a stock that you change with − and +, and optionally a location (e.g. “Drawer 2”), a best-before date and a minimum stock. Items about to expire are highlighted in colour, empty ones move to “Out of stock”, and one tap puts an item on the shopping list.' },
      { q: 'How does barcode scanning work – also with products from abroad?', a: 'Tap the scan icon and point the camera at the barcode. merkio looks the product up in the worldwide Open Food Facts database and enters its general name, such as “Milk” instead of the exact variety. Barcodes (EAN) are international, so this also works with products from other countries. If the database does not know a product, you enter the name once – merkio remembers it for your group. Camera images are only processed on your device.' },
      { q: 'I use Microsoft To Do – can I bring my tasks with me?', a: 'Yes. Open the web app at app.merkio.de and choose “Import from Microsoft To Do” in the settings. After you sign in with Microsoft, merkio brings your lists into a group – with due dates, reminders, repeats, importance and steps. merkio only reads; nothing changes in Microsoft. Up to 50 lists and 500 tasks are imported; beyond that the oldest are left out. In the Android app the same item in the settings takes you there.' },
    ],
    footerBy: `© ${YEAR} merkio · An app by Arnulf Christa`,
    footerContact: 'Contact',
    footerImprint: 'Imprint',
    footerPrivacy: 'Privacy Policy',
    footerLicenses: 'Licenses',
    footerTerms: 'Terms of Use',
    langAria: 'Language',
    skipToApp: 'Go to web app',
  },
  fr: {
    title: 'merkio – Listes de courses & tâches partagées en temps réel',
    desc: 'merkio – partagez listes de courses, listes de tâches, notes, recettes et inventaires en temps réel avec la famille, la coloc ou l’association – avec scan de codes-barres. Gratuit en appli web (iPhone aussi) ou en application Android.',
    heroH1: 'Des listes partagées,<br><span class="accent">en temps réel</span>',
    lead: '<strong class="lead-hook">Ne plus jamais rien oublier.</strong> Avec merkio, vous organisez vos courses, vos tâches et vos projets communs – en famille, en colocation, dans une association ou simplement pour vous-même. Partagez vos listes, répartissez les tâches et gardez toujours une vue d’ensemble. Ainsi, plus rien n’est oublié, plus rien n’est acheté en double et le prochain barbecue se déroule en toute tranquillité.',
    btnWeb: 'Ouvrir l’appli web',
    btnAndroid: 'Application Android (APK)',
    btnNoteWeb: 'Gratuit · sans installation · aussi pour iPhone & iPad',
    btnNoteAndroid: 'Gratuit · Android 7.0 ou plus récent',
    playAlt: 'Disponible sur Google Play',
    apkLink: 'ou télécharger l’APK directement',
    featuresTitle: 'Ce que merkio sait faire',
    shotsTitle: "Découvrez merkio",
    shots: ["Cochez – tout le monde le voit aussitôt", "En famille, en coloc ou en association", "Importez des recettes, ajoutez les ingrédients", "Sachez ce qu’il vous reste", "Scannez au lieu de taper", "Répartissez et accomplissez les tâches", "Des notes pour tout ce qui compte", "Triées selon le plan de votre magasin"],
    features: [
      { icon: '⚡', title: 'Synchro en temps réel', desc: 'Quand quelqu’un coche un article, tout le monde le voit aussitôt – sans rafraîchir.' },
      { icon: '👨‍👩‍👧', title: 'Groupes', desc: 'Invitez la famille ou les colocataires par code d’invitation ou lien.' },
      { icon: '🍝', title: 'Recettes', desc: 'Rassemblez des recettes à partir de liens (sites de cuisine, Instagram …), de PDF, de scans ou de photos – classées par catégorie. Choisissez les portions et les ingrédients arrivent sur la liste de courses dans les bonnes quantités.' },
      { icon: '📦', title: 'Inventaire', desc: 'Gardez un œil sur ce qu’il y a dans le congélateur, le cellier ou le local de l’association : stock avec − et +, emplacements comme « Tiroir 2 », date de péremption avec code couleur et stock minimum. Ce qui manque passe sur la liste de courses en un geste.' },
      { icon: '🔎', title: 'Scan de code-barres', desc: 'Scannez les produits avec l’appareil photo : merkio les reconnaît grâce à Open Food Facts et écrit simplement « Lait » sur la liste. Dans l’inventaire pour ranger et sortir, au supermarché pour cocher.' },
      { icon: '🏪', title: 'Trié par magasin', desc: 'Associez les articles aux magasins ou groupez par catégorie – et glissez les catégories dans l’ordre de votre supermarché. Ou affichez simplement la liste par ordre alphabétique.' },
      { icon: '🛒', title: 'Courses avec détails', desc: 'Ajoutez un détail comme « le sans lactose », joignez une photo ou marquez un article comme urgent – il passe alors en haut. Avec les prix, vous voyez à peu près combien coûteront les courses. Enregistrez les courses récurrentes comme modèle ; partagez la liste en texte ou imprimez-la.' },
      { icon: '✅', title: 'Listes de tâches', desc: 'Tâches avec échéance, heure et rappel, répétition comme « chaque mardi », sous-tâches, priorités (A/B/C) et responsable. Écrivez simplement la date avec la tâche : « appeler le dentiste demain 10h ». La vue « Aujourd’hui » montre ce qui arrive. Un imprévu ? Reportez la tâche d’un geste à demain ou à la semaine prochaine, ou déplacez-la vers une autre liste. Si elle contient un numéro de téléphone, appelez directement depuis la tâche. Les tâches récurrentes, comme sortir les poubelles, peuvent alterner entre vous. Et la recherche retrouve tout, y compris dans les notes et les éléments terminés.' },
      { icon: '🎙️', title: 'Saisie rapide', desc: 'Dites « lait, deux litres d’eau et des œufs » – et trois articles sont sur la liste. merkio propose ce que vous achetez souvent pendant la saisie. Sur Android, un widget place votre liste sur l’écran d’accueil.' },
      { icon: '📝', title: 'Notes', desc: 'Listes de notes avec texte librement formaté – gras, italique, souligné, listes à puces et couleurs de texte. Avec un bouton Annuler et des catégories pour regrouper vos notes.' },
      { icon: '📴', title: 'Fonctionne hors ligne', desc: 'Pas de réseau au supermarché ? L’appli Android fonctionne aussi hors ligne – les modifications se synchronisent automatiquement dès le retour en ligne.' },
      { icon: '🌍', title: 'Multilingue', desc: 'Entièrement en allemand, anglais et français – avec les supermarchés adaptés à chaque pays.' },
      { icon: '🔔', title: 'Notifications', desc: 'Quand quelqu’un ajoute un article à la liste de courses, vous recevez une alerte groupée – les urgences tout de suite. De courts messages comme « Je suis au magasin » vont à tout le monde. Si quelqu’un vous attribue une tâche, vous l’apprenez peu après. De même quand une tâche que vous avez attribuée est terminée. Aussi dans le navigateur, et dans l’appli Android merkio rappelle les tâches à l’heure choisie.' },
      { icon: '🎁', title: 'Gratuit', desc: 'merkio est entièrement gratuit – sans publicité, sans coûts cachés et sans abonnement. Lancez-vous, tout simplement.' },
    ],
    usageTitle: 'Comment utiliser merkio',
    web: {
      title: 'Appli web (dans le navigateur)',
      desc: 'Prête à l’emploi immédiatement sur mobile, tablette et PC – sans installation. Fonctionne aussi sur iPhone et iPad.',
      steps: ['Ouvrez <code>app.merkio.de</code> dans votre navigateur.', 'Créez un compte, puis créez un groupe ou rejoignez-en un avec un code.', 'En option, choisissez « Ajouter à l’écran d’accueil » dans le menu du navigateur – merkio se lance alors comme une vraie application.'],
      installTitle: '📲 Installer comme application sur l’écran d’accueil',
      installIphone: '<strong>iPhone/iPad :</strong> Ouvrez <code>app.merkio.de</code> dans <strong>Safari</strong> → touchez l’icône de partage <span aria-hidden="true">⎋</span> (carré avec flèche vers le haut) → choisissez « <strong>Sur l’écran d’accueil</strong> » → « Ajouter ». merkio apparaît alors avec sa propre icône, comme une vraie application.',
      installAndroidBrowser: '<strong>Android (navigateur) :</strong> Dans Chrome, ouvrez le menu <span aria-hidden="true">⋮</span> → « <strong>Installer l’application</strong> » ou « Ajouter à l’écran d’accueil ».',
      cta: 'Ouvrir l’appli web',
    },
    android: {
      title: 'Application Android',
      desc: 'Application native sur Google Play – avec notifications push.',
      steps: ['Touchez « Disponible sur Google Play » et installez merkio.', 'Ouvrez l’application, créez un compte, créez ou rejoignez un groupe – terminé.'],
      cta: 'Télécharger l’APK',
    },
    hint: '<strong>Remarque :</strong> les deux versions utilisent le même compte et les mêmes listes – passez librement de l’appli web à l’application Android. L’application Android est disponible sur Google Play ; vous pouvez aussi télécharger l’APK directement.',
    faqTitle: 'Questions fréquentes',
    faq: [
      { q: 'Comment partager une liste de courses en temps réel avec d’autres ?', a: 'Créez un groupe dans merkio et invitez votre famille, vos colocataires ou les membres de votre association par code d’invitation ou par lien. Chaque modification – par exemple un article coché – apparaît instantanément pour tous les membres, sans rafraîchir la page.' },
      { q: 'merkio est-il vraiment gratuit ?', a: 'Oui. merkio est entièrement gratuit – sans publicité, sans coûts cachés et sans abonnement.' },
      { q: 'Dois-je installer quelque chose ? merkio fonctionne-t-il sur iPhone ?', a: 'Non, vous pouvez utiliser merkio comme appli web directement dans le navigateur – sur iPhone, iPad, Android et PC, sans installation. Une application Android native gratuite est également disponible.' },
      { q: 'À qui s’adresse merkio ?', a: 'Aux familles, aux colocations, aux associations et aux équipes – ou simplement à vous seul. Partout où des listes sont partagées et des tâches réparties.' },
      { q: 'Puis-je gérer ensemble les listes de courses et les listes de tâches ?', a: 'Oui. merkio propose des listes de courses, des listes de tâches avec échéance, rappel, répétition, sous-tâches, priorités (A/B/C) et responsable, des listes de notes, un carnet de recettes et des listes d’inventaire – le tout au même endroit.' },
      { q: 'Comment fonctionnent les recettes ?', a: 'Créez une liste de recettes et ajoutez-en : par lien (p. ex. un site de cuisine ou Instagram), en PDF – même scanné –, fichier Word ou texte, en photo ou en texte collé. merkio lit les ingrédients, la préparation et la photo du plat, classe la recette dans une catégorie et indique son origine, par exemple « Recette de famille ». Dans la recette, vous choisissez les portions et ajoutez les ingrédients à une liste de courses en un geste ; dans la liste de courses, la même chose passe par « Importer une recette » – là, le nom d’un plat suffit aussi.' },
      { q: 'Comment gérer mon inventaire ?', a: 'Créez une liste de type « Inventaire » – par exemple pour le congélateur, le cellier ou le matériel sportif d’une association. Chaque article a un stock que vous modifiez avec − et +, et en option un emplacement (p. ex. « Tiroir 2 »), une date de péremption et un stock minimum. Les articles qui arrivent à échéance sont signalés en couleur, ceux qui sont vides passent dans « En rupture », et un geste suffit pour mettre un article sur la liste de courses.' },
      { q: 'Comment fonctionne le scan de codes-barres – aussi avec des produits de l’étranger ?', a: 'Touchez l’icône de scan et visez le code-barres avec l’appareil photo. merkio recherche le produit dans la base mondiale Open Food Facts et inscrit son nom général, par exemple « Lait » plutôt que la variété exacte. Les codes-barres (EAN) sont internationaux, cela fonctionne donc aussi avec des produits d’autres pays. Si la base ne connaît pas un produit, vous saisissez son nom une fois – merkio le retient pour votre groupe. Les images de l’appareil photo sont analysées uniquement sur votre appareil.' },
      { q: 'J’utilise Microsoft To Do – puis-je emporter mes tâches ?', a: 'Oui. Ouvrez l’appli web sur app.merkio.de et choisissez « Importer depuis Microsoft To Do » dans les paramètres. Après la connexion à Microsoft, merkio reprend vos listes dans un groupe – avec échéance, rappel, répétition, importance et étapes. merkio ne fait que lire, rien ne change chez Microsoft. Jusqu’à 50 listes et 500 tâches sont reprises ; au-delà, les plus anciennes sont laissées de côté. Dans l’appli Android, la même option des paramètres vous y mène.' },
    ],
    footerBy: `© ${YEAR} merkio · Une application d’Arnulf Christa`,
    footerContact: 'Contact',
    footerImprint: 'Mentions légales',
    footerPrivacy: 'Confidentialité',
    footerLicenses: 'Licences',
    footerTerms: 'Conditions d’utilisation',
    langAria: 'Langue',
    skipToApp: 'Vers l’appli web',
  },
}

/* ────────────────────────────── Helpers ────────────────────────────── */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const WEB_ICON = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M3 12h18M12 3c2.6 2.7 2.6 15.3 0 18M12 3c-2.6 2.7-2.6 15.3 0 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
const DL_ICON = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'

function hreflangBlock() {
  const map = { de: 'de', en: 'en', fr: 'fr' }
  let out = LANGS.map((l) => `  <link rel="alternate" hreflang="${map[l]}" href="${SITE}${pathFor(l)}" />`).join('\n')
  out += `\n  <link rel="alternate" hreflang="x-default" href="${SITE}/" />`
  return out
}

function jsonLd(c, l) {
  const software = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'merkio',
    operatingSystem: 'Android, Web',
    applicationCategory: 'ProductivityApplication',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    url: SITE + pathFor(l),
    inLanguage: l,
    description: c.desc,
    image: SITE + '/og-image.png',
    softwareVersion: '1.0.24',
    installUrl: PLAY,
    featureList: c.features.map((f) => f.title),
    author: { '@type': 'Organization', name: 'Christa Consult', url: SITE },
  }
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Christa Consult',
    url: SITE,
    logo: SITE + '/logomerkio1.png',
  }
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  return [software, org, faq]
    .map((o) => `  <script type="application/ld+json">${JSON.stringify(o)}</script>`)
    .join('\n')
}

function langbar(current) {
  return LANGS.map((l) => {
    const label = l.toUpperCase()
    const cls = l === current ? ' class="active"' : ''
    return `<a href="${pathFor(l)}"${cls} hreflang="${l}">${label}</a>`
  }).join('\n          ')
}

const SHOT_FILES = ['01-einkauf', '02-gruppe', '03-rezept', '04-vorrat', '05-barcode', '06-todo', '07-notiz', '08-sortierung']
function shotsHtml(l, c) {
  return SHOT_FILES.map((f, i) => `          <figure class="shot"><img src="/shots/${l}-${f}.webp" width="540" height="960" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async" alt="${esc(c.shots[i])}" /></figure>`).join('\n')
}

function featuresHtml(c) {
  return c.features.map((f) => `          <div class="feature">
            <div class="ico">${f.icon}</div>
            <h3>${f.title}</h3>
            <p>${f.desc}</p>
          </div>`).join('\n')
}

function stepsHtml(steps) {
  return steps.map((s) => `              <li>${s}</li>`).join('\n')
}

function faqHtml(c) {
  return c.faq.map((f) => `          <div class="faq-item">
            <h3>${f.q}</h3>
            <p>${f.a}</p>
          </div>`).join('\n')
}

/* ────────────────────────────── Template ────────────────────────────── */
function render(l) {
  const c = C[l]
  const canonical = SITE + pathFor(l)
  return `<!DOCTYPE html>
<html lang="${l}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(c.title)}</title>
  <meta name="description" content="${esc(c.desc)}" />
  <meta name="theme-color" content="#0050AA" />
  <link rel="canonical" href="${canonical}" />
  <link rel="icon" type="image/png" href="/logomerkio1.png" />
${hreflangBlock()}

  <!-- Open Graph / Social -->
  <meta property="og:site_name" content="merkio" />
  <meta property="og:title" content="${esc(c.title)}" />
  <meta property="og:description" content="${esc(c.desc)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${SITE}/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="merkio – gemeinsame Listen in Echtzeit teilen" />
  <meta property="og:locale" content="${OG_LOCALE[l]}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(c.title)}" />
  <meta name="twitter:description" content="${esc(c.desc)}" />
  <meta name="twitter:image" content="${SITE}/og-image.png" />

${jsonLd(c, l)}

  <style>
    :root {
      --blue: #0050AA;
      --blue-dark: #003c80;
      --yellow: #FFF000;
      --ink: #1a1c20;
      --muted: #5b6470;
      --bg: #f5f7fa;
      --card: #ffffff;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: var(--ink);
      background: var(--bg);
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    .wrap { max-width: 880px; margin: 0 auto; padding: 0 20px; }

    header { padding: 28px 0; }
    .headrow { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
    .logo img { height: 192px; width: auto; display: block; }
    .langbar { display: flex; gap: 6px; }
    .langbar a {
      border: 1px solid #d3dae3; background: #fff; color: var(--muted);
      font: inherit; font-size: 14px; font-weight: 600; text-decoration: none;
      padding: 6px 12px; border-radius: 999px; cursor: pointer;
      transition: all .15s ease;
    }
    .langbar a:hover { border-color: var(--blue); color: var(--blue); }
    .langbar a.active { background: var(--blue); color: #fff; border-color: var(--blue); }

    .hero {
      text-align: center;
      padding: 40px 0 64px;
      background: linear-gradient(180deg, #ffffff 0%, var(--bg) 100%);
    }
    .hero h1 {
      font-size: clamp(30px, 6vw, 46px);
      font-weight: 800; line-height: 1.15; margin: 28px 0 16px;
    }
    .hero h1 .accent { color: var(--blue); }
    .hero p.lead {
      font-size: clamp(17px, 2.5vw, 20px); color: var(--muted);
      max-width: 620px; margin: 0 auto 36px;
    }
    .hero p.lead .lead-hook {
      display: block; color: var(--ink); font-weight: 800;
      font-size: 1.15em; margin-bottom: 10px;
    }

    .btn-row { display: flex; gap: 18px; justify-content: center; align-items: flex-start; flex-wrap: wrap; }
    .btn-col { display: flex; flex-direction: column; align-items: center; gap: 10px; }
    .btn {
      display: inline-flex; align-items: center; gap: 10px;
      background: var(--blue); color: #fff; text-decoration: none;
      font-weight: 700; font-size: 18px;
      padding: 16px 30px; border-radius: 14px;
      box-shadow: 0 8px 24px rgba(0,80,170,0.28);
      transition: transform .15s ease, box-shadow .15s ease, background .15s ease;
    }
    .btn:hover { background: var(--blue-dark); transform: translateY(-2px); box-shadow: 0 12px 30px rgba(0,80,170,0.35); }
    .btn svg { width: 22px; height: 22px; }
    .btn.secondary {
      background: #fff; color: var(--blue);
      border: 2px solid var(--blue);
      box-shadow: 0 4px 16px rgba(20,28,40,0.08);
    }
    .btn.secondary:hover { background: #eaf2fc; }
    .btn.sm { font-size: 15px; padding: 12px 22px; }
    .play-badge { display: inline-block; line-height: 0; }
    .play-badge img { height: 64px; width: auto; }
    .option .play-badge img { height: 56px; }
    .btn-note a, .apk-link { color: var(--blue); }
    .apk-link { display: block; margin-top: 8px; font-size: 14px; }
    .btn-note { display: block; margin-top: 0; font-size: 14px; color: var(--muted); text-align: center; max-width: 260px; }

    section.block { padding: 56px 0; }
    section.block h2 {
      font-size: clamp(22px, 4vw, 30px); font-weight: 800;
      text-align: center; margin-bottom: 40px;
    }

    .shots-block { padding-bottom: 40px; }
    .shots {
      display: flex; gap: 18px; overflow-x: auto; scroll-snap-type: x mandatory;
      padding: 4px max(20px, calc((100vw - 1100px) / 2)) 18px; scrollbar-width: thin;
    }
    .shot { flex: 0 0 auto; width: clamp(200px, 26vw, 260px); scroll-snap-align: center; }
    .shot img { width: 100%; height: auto; display: block; border-radius: 18px; box-shadow: 0 10px 28px rgba(20,28,40,0.18); }

    .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 20px; }
    .feature {
      background: var(--card); border-radius: 16px; padding: 26px;
      box-shadow: 0 2px 12px rgba(20,28,40,0.06);
    }
    .feature .ico {
      width: 46px; height: 46px; border-radius: 12px; background: #eaf2fc;
      display: flex; align-items: center; justify-content: center; margin-bottom: 16px;
      font-size: 24px;
    }
    .feature h3 { font-size: 18px; margin-bottom: 6px; }
    .feature p { color: var(--muted); font-size: 15px; }

    .options {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
      gap: 24px; max-width: 760px; margin: 0 auto;
    }
    .option {
      background: var(--card); border-radius: 18px; padding: 28px;
      box-shadow: 0 2px 12px rgba(20,28,40,0.06);
      display: flex; flex-direction: column;
    }
    .option .ico {
      width: 52px; height: 52px; border-radius: 14px; background: #eaf2fc;
      display: flex; align-items: center; justify-content: center; font-size: 28px; margin-bottom: 16px;
    }
    .option h3 { font-size: 20px; margin-bottom: 6px; }
    .option > p { color: var(--muted); font-size: 15px; margin-bottom: 18px; }
    .ministeps { list-style: none; counter-reset: ms; margin: 0 0 22px; padding: 0; flex: 1; }
    .ministeps li {
      position: relative; padding-left: 32px; margin-bottom: 12px;
      font-size: 14.5px; color: var(--ink);
    }
    .ministeps li::before {
      counter-increment: ms; content: counter(ms);
      position: absolute; left: 0; top: 1px;
      width: 22px; height: 22px; border-radius: 50%;
      background: var(--blue); color: #fff; font-size: 12px; font-weight: 800;
      display: flex; align-items: center; justify-content: center;
    }
    .ministeps code, .step code { background: #eef1f5; padding: 1px 6px; border-radius: 5px; font-size: 13px; }
    .option .btn { align-self: flex-start; }

    .hint {
      max-width: 720px; margin: 28px auto 0; padding: 16px 18px;
      background: #fffbe6; border: 1px solid #ffe27a; border-radius: 12px;
      font-size: 14px; color: #6b5800;
    }

    .install-box {
      margin: 4px 0 16px; padding: 12px 14px;
      background: #eef5ff; border: 1px solid #c9defa; border-radius: 10px;
      font-size: 13.5px; color: var(--ink); text-align: left;
    }
    .install-box h4 { font-size: 14px; margin-bottom: 6px; }
    .install-box p { margin: 4px 0; color: var(--muted); }
    .install-box p strong { color: var(--ink); }
    .install-box code { background: #dfeafc; padding: 1px 6px; border-radius: 5px; font-size: 12.5px; }

    /* FAQ */
    .faq { max-width: 760px; margin: 0 auto; display: grid; gap: 14px; }
    .faq-item {
      background: var(--card); border-radius: 14px; padding: 20px 22px;
      box-shadow: 0 2px 12px rgba(20,28,40,0.06);
    }
    .faq-item h3 { font-size: 17px; margin-bottom: 6px; color: var(--ink); }
    .faq-item p { color: var(--muted); font-size: 15px; }

    footer {
      text-align: center; padding: 40px 0; color: var(--muted); font-size: 14px;
      border-top: 1px solid #e4e8ee;
    }
    footer a { color: var(--blue); text-decoration: none; }
    footer a:hover { text-decoration: underline; }
  </style>
  <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "82c1f51bcc9e4f228c35b2dca4b441af"}'></script>
</head>
<body>

  <header>
    <div class="wrap">
      <div class="headrow">
        <a class="logo" href="${pathFor(l)}">
          <img src="/logomerkio1.png" alt="merkio" />
        </a>
        <nav class="langbar" aria-label="${esc(c.langAria)}">
          ${langbar(l)}
        </nav>
      </div>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="wrap">
        <h1>${c.heroH1}</h1>
        <p class="lead">${c.lead}</p>
        <div class="btn-row">
          <div class="btn-col">
            <a class="btn" href="${APP}">
              ${WEB_ICON}
              <span>${c.btnWeb}</span>
            </a>
            <span class="btn-note">${c.btnNoteWeb}</span>
          </div>
          <div class="btn-col">
            <a class="play-badge" href="${PLAY}"><img src="/badges/google-play-${l}.svg" alt="${esc(c.playAlt)}" height="64" /></a>
            <span class="btn-note">${c.btnNoteAndroid} · <a href="${APK}">${c.apkLink}</a></span>
          </div>
        </div>
      </div>
    </section>

    <section class="block shots-block">
      <div class="wrap">
        <h2>${c.shotsTitle}</h2>
      </div>
      <div class="shots" tabindex="0" aria-label="${esc(c.shotsTitle)}">
${shotsHtml(l, c)}
      </div>
    </section>

    <section class="block">
      <div class="wrap">
        <h2>${c.featuresTitle}</h2>
        <div class="features">
${featuresHtml(c)}
        </div>
      </div>
    </section>

    <section class="block" id="install" style="background:#fff;">
      <div class="wrap">
        <h2>${c.usageTitle}</h2>
        <div class="options">
          <div class="option">
            <div class="ico">🌐</div>
            <h3>${c.web.title}</h3>
            <p>${c.web.desc}</p>
            <ol class="ministeps">
${stepsHtml(c.web.steps)}
            </ol>
            <div class="install-box">
              <h4>${c.web.installTitle}</h4>
              <p>${c.web.installIphone}</p>
              <p>${c.web.installAndroidBrowser}</p>
            </div>
            <a class="btn sm" href="${APP}">${c.web.cta}</a>
          </div>
          <div class="option">
            <div class="ico">🤖</div>
            <h3>${c.android.title}</h3>
            <p>${c.android.desc}</p>
            <ol class="ministeps">
${stepsHtml(c.android.steps)}
            </ol>
            <a class="play-badge" href="${PLAY}"><img src="/badges/google-play-${l}.svg" alt="${esc(c.playAlt)}" height="56" /></a>
            <a class="apk-link" href="${APK}">${c.apkLink}</a>
          </div>
        </div>
        <div class="hint">${c.hint}</div>
      </div>
    </section>

    <section class="block" id="faq">
      <div class="wrap">
        <h2>${c.faqTitle}</h2>
        <div class="faq">
${faqHtml(c)}
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="wrap">
      <p>${c.footerBy}</p>
      <p style="margin-top:6px;">
        <a href="mailto:mail@christa-web.de">${c.footerContact}</a>
        &nbsp;·&nbsp; <a href="/impressum.html">${c.footerImprint}</a>
        &nbsp;·&nbsp; <a href="/datenschutz.html">${c.footerPrivacy}</a>
        &nbsp;·&nbsp; <a href="/lizenzen.html">${c.footerLicenses}</a>
        &nbsp;·&nbsp; <a href="/nutzungsbedingungen.html">${c.footerTerms}</a>
      </p>
    </div>
  </footer>

</body>
</html>
`
}

/* ────────────────────────────── Schreiben ────────────────────────────── */
for (const l of LANGS) {
  const html = render(l)
  if (l === 'de') {
    writeFileSync(join(ROOT, 'index.html'), html)
  } else {
    mkdirSync(join(ROOT, l), { recursive: true })
    writeFileSync(join(ROOT, l, 'index.html'), html)
  }
  console.log(`generated ${pathFor(l)}index.html`)
}
console.log('done.')
