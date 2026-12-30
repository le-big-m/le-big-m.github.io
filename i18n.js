// =====================================================================
//  LE BIG M – langues (English par défaut / Français)
//  Bouton "FR / EN" f l header. L'ikhtiyar kayt7fed f localStorage.
//  L'texte f l HTML mktoub b l Français; l English kayji mn had l fichier.
//  Bach tzid tarjama: zid "texte français": "English text" f UI_EN,
//  ola meta f META_EN, ola smiya dyal produit f NAME_EN (b l id).
//  Needs products.js loaded before this file, and index.js after it.
// =====================================================================

const LANG_KEY = 'shms-lang';
const LANG = (() => { try { return localStorage.getItem(LANG_KEY) === 'fr' ? 'fr' : 'en'; } catch (e) { return 'en'; } })();
const IS_EN = LANG === 'en';

// ---------------------------------------------------------------------
//  Interface (pages + panier + fenêtre produit)
// ---------------------------------------------------------------------
const UI_EN = {
    // header / nav
    "Accueil": "Home",
    "Produits": "Shop",
    "Commander": "Order",
    "La boutique": "The store",
    "Panier": "Cart",
    // hero
    "Caps & shades · El Qliaa": "Caps & shades · El Qliaa",
    "Caps & shades.": "Caps & shades.",
    "Rechercher": "Search",
    "Voir le shop": "Shop now",
    "La sélection": "The selection",
    "Les pièces du moment.": "Pieces of the moment.",
    "Le catalogue arrive bientôt.": "The catalog is coming soon.",
    "Aperçu": "Preview",
    "Bientôt": "Coming soon",
    "Aperçu – les vrais modèles arrivent bientôt.": "Preview – the real styles are coming soon.",
    "Écris-nous sur WhatsApp": "Message us on WhatsApp",
    "Bientôt en vitrine": "Coming soon to the vitrine",
    "Écris-nous sur WhatsApp pour voir les modèles disponibles.": "Message us on WhatsApp to see the available styles.",
    "Catégories": "Categories",
    "La vitrine": "The vitrine",
    "Ouvre la vitrine.": "Open the vitrine.",
    "Tire la poignée et regarde ce qu’il y a sur les étagères.": "Pull the handle and see what is on the shelves.",
    "Fais tourner chaque pièce à 360° et regarde-la sous tous les angles.": "Spin every piece 360° and see it from every angle.",
    "El Qliaa, Maroc": "El Qliaa, Morocco",
    "Lunettes de soleil": "Sunglasses",
    "pour les jours de fête.": "for party days.",
    "Des caps et des shades qui mettent l’ambiance.": "Caps and shades that bring the vibe.",
    "Voir les shades": "Shop the shades",
    "Commander sur WhatsApp": "Order on WhatsApp",
    "protection": "protection",
    "1 clic": "1 tap",
    "commande WhatsApp": "WhatsApp order",
    "bonne humeur": "good mood",
    "Party mode": "Party mode",
    // marquee
    "Polarisées": "Polarized",
    // categories
    "Le club": "The club",
    "Choisis ton mode.": "Pick your mode.",
    "Des lunettes qui se voient de loin et des casquettes qui finissent le fit. Pour la plage, le terrain ou la soirée.": "Shades you can spot from a mile away and caps that finish the fit. For the beach, the court or the party.",
    "Rétro": "Retro",
    "Grands verres miroir, polarisés.": "Big mirrored lenses, polarized.",
    "Rondes, Y2K, cat-eye.": "Round, Y2K, cat-eye.",
    "Vélo, running, plage.": "Cycling, running, beach.",
    "Visière plate, fermeture snap.": "Flat brim, snap closure.",
    "Dos fermé, choisis ta taille.": "Closed back, pick your size.",
    "Dad caps": "Dad caps",
    "Souples, visière courbée.": "Soft, curved brim.",
    "Filet derrière, look 90s.": "Mesh back, 90s look.",
    "5-panel": "5-panel",
    "Camp caps légères et plates.": "Light, flat camp caps.",
    "Caps sport": "Sport caps",
    "Running, respirantes.": "Running, breathable.",
    "👑 Fitted": "👑 Fitted",
    "😌 Dad caps": "😌 Dad caps",
    "🏕️ 5-panel": "🏕️ 5-panel",
    "🏃 Caps sport": "🏃 Sport caps",
    "Tout le shop": "Full shop",
    "Toutes les caps et lunettes.": "Every cap and every pair of shades.",
    "Voir": "View",
    // featured
    "Hot right now": "Hot right now",
    "Nouveautés": "New arrivals",
    "Les derniers drops.": "The latest drops.",
    "Best sellers": "Best sellers",
    "Les plus demandés.": "Most wanted.",
    "Les plus chauds.": "The hottest picks.",
    "Tous les produits": "All products",
    "Et bien plus en boutique…": "And loads more in store…",
    "Voir tout le catalogue ou demandez-nous directement.": "Browse the full catalog or just ask us.",
    "Tout voir": "See all",
    // steps
    "Simple & rapide": "Quick & easy",
    "Commander en 3 étapes.": "Order in 3 steps.",
    "Pas besoin de compte ni de carte bancaire.": "No account, no card needed.",
    "Choisis": "Pick",
    "Ajoute tes lunettes et casquettes au panier, depuis ton téléphone.": "Add your shades and caps to the cart, right from your phone.",
    "Envoie sur WhatsApp": "Send on WhatsApp",
    "Un clic et ta commande part sur notre WhatsApp. On te confirme prix, couleurs et dispo.": "One tap and your order lands on our WhatsApp. We confirm prices, colors and stock.",
    "Récupère ou fais-toi livrer": "Pick up or get it delivered",
    "Passe au shop ou demande la livraison.": "Swing by the store or ask for delivery.",
    // store
    "Viens les essayer.": "Come try them on.",
    "Passe au shop, essaie toutes les paires devant le miroir et repars avec le combo parfait.": "Drop by, try every pair in front of the mirror and leave with the perfect combo.",
    "Adresse": "Address",
    "Téléphone / WhatsApp": "Phone / WhatsApp",
    "Itinéraire": "Directions",
    "Nouveaux modèles chaque semaine": "New styles every week",
    // CTA
    "Une question sur un modèle ? Écris-nous sur WhatsApp.": "Question about a style? Text us on WhatsApp.",
    "On répond vite, promis.": "We reply fast, promise.",
    "Écrire sur WhatsApp": "Message us on WhatsApp",
    "Tu cherches un modèle précis ?": "Looking for a specific style?",
    // footer
    "Casquettes et lunettes de soleil. Bonne humeur incluse.": "Caps and sunglasses. Good mood included.",
    "Boutique": "Store",
    "Itinéraire Google Maps": "Directions on Google Maps",
    "Maroc": "Morocco",
    // products page
    "/ Produits": "/ Shop",
    "Le": "The",
    "shop.": "shop.",
    "Ajoute au panier puis envoie ta commande sur WhatsApp. On te répond avec les prix, les couleurs et la dispo.": "Add to cart, then send your order on WhatsApp. We'll reply with prices, colors and stock.",
    "Rechercher : shield, snapback, rétro…": "Search: shield, snapback, retro…",
    "Tout": "All",
    "👓 Rétro": "👓 Retro",
    "Aucun modèle trouvé": "No styles found",
    "On a sûrement ce que tu cherches au shop. Demande-nous !": "We probably have what you need in store. Just ask!",
    "Demander sur WhatsApp": "Ask on WhatsApp",
    "Activez JavaScript pour voir les produits, ou contactez-nous sur WhatsApp.": "Turn on JavaScript to see the products, or contact us on WhatsApp.",
    // cards
    "Prix sur": "Price on",
    "Ajouter": "Add",
    "Ajouté": "Added",
    "produit": "product",
    "produits": "products",
    "Vous cherchez autre chose ?": "Looking for something else?",
    "On a beaucoup d'autres modèles en boutique.": "We have plenty more styles in store.",
    "Demander": "Ask",
    // cart
    "Mon panier 🛍️": "My cart 🛍️",
    "Fermer": "Close",
    "Vider le panier": "Empty cart",
    "Votre panier est vide.": "Your cart is empty.",
    "Voir les produits →": "Browse products →",
    "Prix sur WhatsApp": "Price on WhatsApp",
    "Les prix vous seront confirmés sur WhatsApp.": "We'll confirm prices on WhatsApp.",
    "produit(s) prix sur WhatsApp": "item(s) priced on WhatsApp",
    "Moins": "Less",
    "Plus": "More",
    // quick view
    "Détails du produit": "Product details",
    "Prix et couleurs – demandez-nous sur WhatsApp": "Price and colors – ask us on WhatsApp",
    "Demander le prix": "Ask for the price",
    "Essayage possible en boutique": "Try them on in store",
    "Essayer en 3D avec la caméra": "Try it on in 3D with your camera",
    "Essayage 3D": "3D try-on",
    "Chargement de la caméra…": "Starting the camera…",
    "Mets ton visage face à la caméra": "Face the camera",
    "Caméra refusée ou indisponible. Autorise la caméra dans ton navigateur.": "Camera blocked or unavailable. Allow the camera in your browser.",
    "Impossible de charger l'essayage. Vérifie ta connexion internet.": "Could not load the try-on. Check your internet connection.",
    "Photo": "Photo",
    "Rien n'est enregistré : l'image reste sur ton téléphone.": "Nothing is saved: the video stays on your device.",
    "Porté par notre modèle": "Worn by our model",
    "Showroom 3D": "3D showroom",
    "Tourne-la.": "Spin it.",
    "Essaie-la.": "Try it on.",
    "Fais tourner chaque pièce à 360°, puis essaie-la sur ta tête avec la caméra.": "Spin every piece 360°, then try it on your head with your camera.",
    "Voir le produit": "View product",
    "Glisse pour tourner": "Drag to spin",
    "Précédent": "Previous",
    "Suivant": "Next",
    "Réponse rapide sur WhatsApp": "Fast reply on WhatsApp",
    // vitrine
    "Casquettes": "Caps",
    "Lunettes": "Sunglasses",
    "Fermer la vitrine": "Close the display",
    "Tire la poignée": "Pull the handle",
    "Ouvrir la vitrine": "Open the display",
    // <title>
    "LE BIG M | Casquettes & lunettes à El Qliaa": "LE BIG M | Caps & sunglasses in El Qliaa",
    "Le shop | LE BIG M": "Shop | LE BIG M"
};

function t(s) {
    if (!IS_EN) return s;
    const v = UI_EN[s];
    return v === undefined ? s : v;
}

// ---------------------------------------------------------------------
//  Catégories
// ---------------------------------------------------------------------
const SECTION_TITLE_EN = {
    shields: 'Shield sunglasses', retro: 'Retro sunglasses', sport: 'Sport sunglasses',
    snapbacks: 'Snapbacks', fitted: 'Fitted caps', dad: 'Dad caps & strapbacks', trucker: 'Trucker caps',
    fivepanel: '5-panel & camp caps', sportcap: 'Sport caps'
};
function sectionTitle(sec) { return IS_EN ? (SECTION_TITLE_EN[sec.section] || sec.title) : sec.title; }

// ---------------------------------------------------------------------
//  Types génériques
// ---------------------------------------------------------------------
const BRAND_EN = {
    "Masque": "Goggles", "Rétro": "Retro", "Accessoire": "Accessory", "Bob": "Bucket hat",
    "Bonnet": "Beanie", "Visière": "Visor", "Casquette": "Cap",
};
function pBrand(p) { return IS_EN ? (BRAND_EN[p.brand] || p.brand) : p.brand; }

// ---------------------------------------------------------------------
//  Smiyat dyal les produits
// ---------------------------------------------------------------------
const NAME_EN = {
    'snap-c-bandana': 'Snapback "C" bandana', 'ne-sox-roses': 'Chicago White Sox roses 59FIFTY', 'ne-pirates-steel-city': 'Pittsburgh Pirates "Steel City" 59FIFTY', 'dad-dragon-gold': 'Gold dragon cap',
    'sh-flamingo': 'Shield "Flamingo" pink mirror lenses',
    'sh-laser': 'Shield "Laser" rainbow lenses',
    'sh-midnight': 'Shield "Midnight" matte black',
    'sh-ice': 'Shield "Ice" glacier blue lenses',
    'sh-goggle': 'Ski & snow goggles',
    'rt-round': 'Round metal sunglasses',
    'rt-y2k': 'Thin oval Y2K sunglasses',
    'rt-square': 'Oversized square sunglasses',
    'rt-cateye': 'Cat-eye sunglasses',
    'rt-heart': 'Heart sunglasses',
    'sp-bike': 'Wraparound cycling sunglasses',
    'sp-run': 'Running sunglasses',
    'sp-beach': 'Floating beach sunglasses',
    'cp-snap-logo': 'Embroidered logo snapback',
    'cp-snap-neon': 'Neon flat-brim snapback',
    'cp-snap-palm': 'Palm print snapback',
    'cp-dad': 'Washed dad cap',
    'cp-kids': 'Kids cap',
    'tr-classic': 'Classic mesh trucker',
    'tr-sunset': 'Trucker "Sunset" gradient',
    'tr-flames': 'Flames trucker',
    'tr-party': 'Trucker "Party Mode"',
    'cp-snap-graff': 'Graffiti snapback',
    'ft-flat': 'Flat-brim fitted',
    'ft-curve': 'Curved-brim fitted',
    'ft-crown': 'Fitted with 3D crown logo',
    'ne-la-burgundy': 'LA burgundy, 2020 World Series patch', 'ne-pit-steel': 'Pittsburgh black “Steel City”', 'ne-ny-black': 'NY black, white logo', 'ne-tor-maroon': 'Toronto maroon',
    'ne-ny-brown': 'NY chocolate brown', 'ne-la-green': 'LA forest green', 'ne-as-burgundy': 'Oakland A\'s burgundy paisley',
    'ne-ny-allblack': 'NY black on black', 'ne-ny-white': 'NY white and navy', 'ne-la-cream': 'LA cream with pins',
    'ne-ny-red': 'NY red, white logo', 'ne-ny-paisley': 'NY black pink paisley', 'ne-red-angel': 'Red with angel patch',
    'ft-stretch': 'Stretch fit cap',
    'dad-smile': 'Smiley embroidered dad cap',
    'dad-cord': 'Corduroy dad cap',
    'dad-leather': 'Leather strap strapback',
    'fp-camp': 'Nylon camp cap',
    'fp-print': 'Printed 5-panel',
    'fp-rope': 'Rope 5-panel',
    'sc-run': 'Lightweight running cap',
    'sc-perf': 'Perforated sport cap',
    'sc-reflect': 'Reflective cap',
};
function pName(p) {
    if (p.preview) { const s = SECTIONS.find(x => x.section === p.section); return s ? sectionTitle(s) : p.name; }
    return IS_EN ? (NAME_EN[p.id] || p.name) : p.name;
}

// ---------------------------------------------------------------------
//  Détails (meta), tarjama b l9it3a: "Polarisées · UV400"
// ---------------------------------------------------------------------
const META_EN = {
    "Polarisées": "Polarized", "Anti-buée": "Anti-fog", "Doré": "Gold", "Argenté": "Silver",
    "Plusieurs couleurs": "Several colors", "Écaille": "Tortoiseshell", "Noir": "Black", "Rose": "Pink", "Rouge": "Red",
    "Ultra légères": "Ultra light", "Anti-glisse": "Non-slip", "Flottent": "They float", "Protection": "Protection",
    "Taille unique": "One size", "Réglable": "Adjustable", "Jaune": "Yellow", "Vert": "Green",
    "4 à 12 ans": "Ages 4 to 12", "Uni / imprimé": "Plain / printed", "Collection hiver": "Winter collection",
    "Combo au choix": "Mix & match combo",
    "Tailles 55 à 62 cm": "Sizes 55 to 62 cm", "Tailles 7 à 7 3/4": "Sizes 7 to 7 3/4",
    "Bientôt disponible": "Coming soon", "Brodé tout autour": "Embroidered all around", "Pirate & bateau": "Pirate & ship",
    "Dessous rose": "Pink undervisor", "Dessous gris": "Grey undervisor", "Dessous rouge": "Red undervisor",
    "Dessous bleu ciel": "Sky-blue undervisor", "Visière marron": "Brown visor", "Brodé 3D": "3D embroidery", "S/M": "S/M", "L/XL": "L/XL",
    "Boucle métal": "Metal buckle", "Beige": "Beige", "Marron": "Brown", "Légère": "Lightweight",
    "Séchage rapide": "Quick-dry", "Plusieurs motifs": "Several prints", "Visière plate": "Flat brim",
    "Gris": "Grey", "Noir": "Black", "Bande bandana paisley": "Paisley bandana band", "Visière simili cuir noir": "Black faux-leather brim", "Roses brodées": "Embroidered roses", "Squelette pirate brodé": "Embroidered pirate skeleton", "Dragon doré imprimé": "Gold dragon print", "Visière courbée": "Curved brim",
    "Respirante": "Breathable", "Anti-transpiration": "Sweat-wicking", "Visible la nuit": "Visible at night"
};
function pMeta(p) {
    if (!p.meta) return '';
    if (!IS_EN) return p.meta;
    return p.meta.split(' · ').map(s => META_EN[s] || s).join(' · ');
}
// Search text in both languages, so "lunettes" and "sunglasses" both work
function pSearch(p) {
    return [p.brand, p.name, p.meta, p.section, NAME_EN[p.id], BRAND_EN[p.brand], SECTION_TITLE_EN[p.section],
        (p.meta || '').split(' · ').map(s => META_EN[s] || '').join(' ')].filter(Boolean).join(' ').toLowerCase();
}

// ---------------------------------------------------------------------
//  Translate the static page (text + placeholder/aria-label/title)
// ---------------------------------------------------------------------
function translatePage(root) {
    if (!IS_EN) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: n => (n.parentNode && /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
        const raw = n.nodeValue;
        const key = raw.trim();
        if (!key || UI_EN[key] === undefined) return;
        const lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
        n.nodeValue = lead + UI_EN[key] + trail;
    });
    root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el => {
        ['placeholder', 'aria-label', 'title'].forEach(a => {
            const v = el.getAttribute(a);
            if (v && UI_EN[v] !== undefined) el.setAttribute(a, UI_EN[v]);
        });
    });
}

document.documentElement.lang = LANG;
if (IS_EN) {
    if (UI_EN[document.title]) document.title = UI_EN[document.title];
    translatePage(document.body);
}

// ---------------------------------------------------------------------
//  Language button (in the header, next to the cart)
// ---------------------------------------------------------------------
document.querySelectorAll('.nav-actions').forEach(actions => {
    const btn = document.createElement('button');
    btn.className = 'lang-btn';
    btn.type = 'button';
    btn.lang = IS_EN ? 'fr' : 'en';
    btn.textContent = IS_EN ? 'FR' : 'EN';
    btn.setAttribute('aria-label', IS_EN ? 'Version française' : 'English version');
    btn.addEventListener('click', () => {
        try { localStorage.setItem(LANG_KEY, IS_EN ? 'fr' : 'en'); } catch (e) { /* private mode */ }
        location.reload();
    });
    actions.insertBefore(btn, actions.firstChild);
});
document.documentElement.classList.add('i18n-ready');
