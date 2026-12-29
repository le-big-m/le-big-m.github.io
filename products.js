// =====================================================================
//  LE BIG M – store info + product list (casquettes & lunettes)
//  Bach tzid produit: copy wa7d { ... } o bddel l ma3lomat dyalo.
//  price: 149  -> kayban "149 MAD"
//  price: null -> kayban "Prix sur WhatsApp"
//  oldPrice: 179 (optionnel) -> taman l9dim mchtob (promo)
//  image: "images/xxx.jpg"  ola  null (ila ma kantch tswira, kayban emoji)
//  section: "shields" | "retro" | "sport" | "snapbacks" | "fitted" | "dad" | "trucker" | "fivepanel" | "sportcap"
//  badge: "Best seller" | "New" | "Drop" | "-10%" | null
// =====================================================================

// ⚠️ BDDEL HAD L MA3LOMAT b dyalek (numéro, Instagram, Maps, adresse)
const STORE = {
    name: 'LE BIG M',
    whatsapp: '212600000000',            // numéro b format international (bla 0)
    phoneDisplay: '06 00 00 00 00',
    instagram: 'https://www.instagram.com/',
    maps: 'https://maps.google.com/',
    address: 'Centre-ville, El Qliaa',
    currency: 'MAD'
};

const PRODUCTS = [
    // ---------------- LUNETTES SHIELD (masque) ----------------
    { id: 'sh-flamingo', section: 'shields', brand: 'Shield', name: 'Shield "Flamingo" verres miroir rose', meta: 'Polarisées · UV400', price: null, image: null, emoji: '🕶️', badge: 'Best seller' },
    { id: 'sh-laser', section: 'shields', brand: 'Shield', name: 'Shield "Laser" verres arc-en-ciel', meta: 'Polarisées · UV400', price: null, image: null, emoji: '🕶️', badge: 'Drop' },
    { id: 'sh-midnight', section: 'shields', brand: 'Shield', name: 'Shield "Midnight" noir mat', meta: 'Polarisées · UV400', price: null, image: null, emoji: '🕶️', badge: null },
    { id: 'sh-ice', section: 'shields', brand: 'Shield', name: 'Shield "Ice" verres bleu glacier', meta: 'UV400', price: null, image: null, emoji: '🥽', badge: 'New' },
    { id: 'sh-goggle', section: 'shields', brand: 'Masque', name: 'Masque ski & snow', meta: 'Anti-buée · UV400', price: null, image: null, emoji: '🥽', badge: null },

    // ---------------- LUNETTES RÉTRO ----------------
    { id: 'rt-round', section: 'retro', brand: 'Rétro', name: 'Lunettes rondes métal', meta: 'Doré · Argenté', price: null, image: null, emoji: '👓', badge: null },
    { id: 'rt-y2k', section: 'retro', brand: 'Rétro', name: 'Lunettes Y2K ovales fines', meta: 'Plusieurs couleurs', price: null, image: null, emoji: '🕶️', badge: 'Best seller' },
    { id: 'rt-square', section: 'retro', brand: 'Rétro', name: 'Lunettes carrées oversize', meta: 'Écaille · Noir', price: null, image: null, emoji: '🕶️', badge: null },
    { id: 'rt-cateye', section: 'retro', brand: 'Rétro', name: 'Lunettes cat-eye', meta: 'Plusieurs couleurs', price: null, image: null, emoji: '🕶️', badge: 'New' },
    { id: 'rt-heart', section: 'retro', brand: 'Fun', name: 'Lunettes cœur', meta: 'Rose · Rouge', price: null, image: null, emoji: '😎', badge: null },

    // ---------------- LUNETTES SPORT ----------------
    { id: 'sp-bike', section: 'sport', brand: 'Sport', name: 'Lunettes vélo enveloppantes', meta: 'Polarisées · Ultra légères', price: null, image: null, emoji: '🚴', badge: null },
    { id: 'sp-run', section: 'sport', brand: 'Sport', name: 'Lunettes running', meta: 'Anti-glisse · UV400', price: null, image: null, emoji: '🏃', badge: 'New' },
    { id: 'sp-beach', section: 'sport', brand: 'Sport', name: 'Lunettes plage flottantes', meta: 'Polarisées · Flottent', price: null, image: null, emoji: '🏄', badge: null },

    // ---------------- SNAPBACKS (visière plate, fermeture snap) ----------------
    { id: 'cp-snap-logo', section: 'snapbacks', brand: 'Snapback', name: 'Snapback logo brodé', meta: 'Taille unique · Réglable', price: null, image: 'images/caps/cp-snap-logo.jpg', emoji: '🧢', badge: 'Best seller' },
    { id: 'cp-snap-neon', section: 'snapbacks', brand: 'Snapback', name: 'Snapback néon visière plate', meta: 'Rose · Jaune · Cyan', price: null, image: 'images/caps/cp-snap-neon.jpg', emoji: '🧢', badge: 'Drop' },
    { id: 'cp-snap-palm', section: 'snapbacks', brand: 'Snapback', name: 'Snapback imprimé palmiers', meta: 'Taille unique', price: null, image: 'images/caps/cp-snap-palm.jpg', emoji: '🌴', badge: null },
    { id: 'cp-snap-graff', section: 'snapbacks', brand: 'Snapback', name: 'Snapback graffiti', meta: 'Taille unique · Réglable', price: null, image: 'images/caps/cp-snap-graff.jpg', emoji: '🎨', badge: 'New' },
    { id: 'cp-kids', section: 'snapbacks', brand: 'Kids', name: 'Casquette enfant', meta: '4 à 12 ans', price: null, image: 'images/caps/cp-kids.jpg', emoji: '🧢', badge: null },

    // ---------------- FITTED (dos fermé, par taille) ----------------
    { id: 'ft-flat', section: 'fitted', brand: 'Fitted', name: 'Fitted visière plate', meta: 'Tailles 55 à 62 cm', price: null, image: 'images/caps/ft-flat.jpg', emoji: '🧢', badge: 'Best seller' },
    { id: 'ft-curve', section: 'fitted', brand: 'Fitted', name: 'Fitted visière courbée', meta: 'Tailles 55 à 62 cm', price: null, image: 'images/caps/ft-curve.jpg', emoji: '🧢', badge: null },
    { id: 'ft-crown', section: 'fitted', brand: 'Fitted', name: 'Fitted logo 3D couronne', meta: 'Brodé 3D · Tailles 55 à 62 cm', price: null, image: 'images/caps/ft-crown.jpg', emoji: '👑', badge: 'Drop' },
    { id: 'ft-stretch', section: 'fitted', brand: 'Stretch fit', name: 'Casquette stretch fit', meta: 'S/M · L/XL', price: null, image: 'images/caps/ft-stretch.jpg', emoji: '🧢', badge: null },
    // ---- New Era 59FIFTY (fitted) ----
    { id: 'ne-la-burgundy', section: 'fitted', brand: 'New Era 59FIFTY', name: 'LA bordeaux patch World Series 2020', meta: 'Dessous rose · Tailles 7 à 7 3/4', price: null, image: null, emoji: '🧢', badge: 'Drop' },
    { id: 'ne-pit-steel', section: 'fitted', brand: 'New Era 59FIFTY', name: 'Pittsburgh noir « Steel City »', meta: 'Brodé tout autour · Pirate & bateau', price: null, image: 'images/caps/spin/ne-pit-steel-front.jpg', spin: ['images/caps/spin/ne-pit-steel-front.jpg', 'images/caps/spin/ne-pit-steel-left.jpg', 'images/caps/spin/ne-pit-steel-back.jpg', 'images/caps/spin/ne-pit-steel-right.jpg'], emoji: '🧢', badge: 'New' },
    { id: 'ne-ny-black', section: 'fitted', brand: 'New Era 59FIFTY', name: 'NY noir logo blanc', meta: 'Dessous rose · Tailles 7 à 7 3/4', price: null, image: 'images/caps/ne-ny-black.jpg', emoji: '🧢', badge: 'Best seller' },
    { id: 'ne-tor-maroon', section: 'fitted', brand: 'New Era 59FIFTY', name: 'Toronto bordeaux', meta: 'Dessous gris · Tailles 7 à 7 3/4', price: null, image: null, emoji: '🧢', badge: null },
    { id: 'ne-ny-brown', section: 'fitted', brand: 'New Era 59FIFTY', name: 'NY marron chocolat', meta: 'Dessous gris · Tailles 7 à 7 3/4', price: null, image: 'images/caps/ne-ny-brown.jpg', emoji: '🧢', badge: 'New' },
    { id: 'ne-la-green', section: 'fitted', brand: 'New Era 59FIFTY', name: 'LA vert forêt', meta: 'Dessous gris · Tailles 7 à 7 3/4', price: null, image: null, emoji: '🧢', badge: null },
    { id: 'ne-as-burgundy', section: 'fitted', brand: 'New Era 59FIFTY', name: 'Oakland A\'s bordeaux paisley', meta: 'Dessous rose · Tailles 7 à 7 3/4', price: null, image: null, emoji: '🧢', badge: 'Drop' },
    { id: 'ne-ny-allblack', section: 'fitted', brand: 'New Era 59FIFTY', name: 'NY noir sur noir', meta: 'Dessous rouge · Tailles 7 à 7 3/4', price: null, image: null, emoji: '🧢', badge: null },
    { id: 'ne-ny-white', section: 'fitted', brand: 'New Era 59FIFTY', name: 'NY blanc et bleu marine', meta: 'Dessous bleu ciel · Tailles 7 à 7 3/4', price: null, image: null, emoji: '🧢', badge: 'New' },
    { id: 'ne-la-cream', section: 'fitted', brand: 'New Era 59FIFTY', name: 'LA crème avec pins', meta: 'Visière marron · Tailles 7 à 7 3/4', price: null, image: null, emoji: '🧢', badge: null },
    { id: 'ne-ny-red', section: 'fitted', brand: 'New Era 59FIFTY', name: 'NY rouge logo blanc', meta: 'Dessous gris · Tailles 7 à 7 3/4', price: null, image: null, emoji: '🧢', badge: null },
    { id: 'ne-ny-paisley', section: 'fitted', brand: 'New Era 59FIFTY', name: 'NY noir paisley rose', meta: 'Dessous rose · Tailles 7 à 7 3/4', price: null, image: null, emoji: '🧢', badge: 'Drop' },
    { id: 'ne-red-angel', section: 'fitted', brand: 'New Era 59FIFTY', name: 'Rouge patch ange', meta: 'Dessous gris · Tailles 7 à 7 3/4', price: null, image: null, emoji: '🧢', badge: null },

    // ---------------- DAD CAPS (souple, visière courbée, strapback) ----------------
    { id: 'cp-dad', section: 'dad', brand: 'Dad cap', name: 'Dad cap délavée', meta: 'Plusieurs couleurs', price: null, image: 'images/caps/cp-dad.jpg', emoji: '🧢', badge: null },
    { id: 'dad-smile', section: 'dad', brand: 'Dad cap', name: 'Dad cap brodée smiley', meta: 'Boucle métal', price: null, image: null, emoji: '😊', badge: 'New' },
    { id: 'dad-cord', section: 'dad', brand: 'Dad cap', name: 'Dad cap velours côtelé', meta: 'Beige · Marron · Noir', price: null, image: 'images/caps/dad-cord.jpg', emoji: '🧢', badge: null },
    { id: 'dad-leather', section: 'dad', brand: 'Strapback', name: 'Strapback lanière cuir', meta: 'Taille unique · Réglable', price: null, image: 'images/caps/dad-leather.jpg', emoji: '🧢', badge: null },

    // ---------------- TRUCKER (filet derrière) ----------------
    { id: 'tr-classic', section: 'trucker', brand: 'Trucker', name: 'Trucker filet classique', meta: 'Taille unique · Réglable', price: null, image: 'images/caps/tr-classic.jpg', emoji: '🧢', badge: 'Best seller' },
    { id: 'tr-sunset', section: 'trucker', brand: 'Trucker', name: 'Trucker "Sunset" dégradé', meta: 'Taille unique', price: null, image: 'images/caps/tr-sunset.jpg', emoji: '🌅', badge: 'New' },
    { id: 'tr-flames', section: 'trucker', brand: 'Trucker', name: 'Trucker flammes', meta: 'Taille unique', price: null, image: null, emoji: '🔥', badge: null },
    { id: 'tr-party', section: 'trucker', brand: 'Trucker', name: 'Trucker "Party Mode"', meta: 'Taille unique', price: null, image: 'images/caps/tr-party.jpg', emoji: '🎉', badge: null },

    // ---------------- 5-PANEL / CAMP CAPS ----------------
    { id: 'fp-camp', section: 'fivepanel', brand: '5-panel', name: 'Camp cap nylon', meta: 'Légère · Séchage rapide', price: null, image: 'images/caps/fp-camp.jpg', emoji: '🏕️', badge: null },
    { id: 'fp-print', section: 'fivepanel', brand: '5-panel', name: '5-panel imprimé', meta: 'Plusieurs motifs', price: null, image: 'images/caps/fp-print.jpg', emoji: '🧢', badge: 'Drop' },
    { id: 'fp-rope', section: 'fivepanel', brand: '5-panel', name: '5-panel cordon (rope)', meta: 'Visière plate', price: null, image: 'images/caps/fp-rope.jpg', emoji: '🧢', badge: null },

    // ---------------- SPORT & RUNNING CAPS ----------------
    { id: 'sc-run', section: 'sportcap', brand: 'Running', name: 'Casquette running légère', meta: 'Respirante · Séchage rapide', price: null, image: 'images/caps/sc-run.jpg', emoji: '🏃', badge: 'New' },
    { id: 'sc-perf', section: 'sportcap', brand: 'Sport', name: 'Casquette sport perforée', meta: 'Anti-transpiration', price: null, image: 'images/caps/sc-perf.jpg', emoji: '⚽', badge: null },
    { id: 'sc-reflect', section: 'sportcap', brand: 'Running', name: 'Casquette réfléchissante', meta: 'Visible la nuit', price: null, image: 'images/caps/sc-reflect.jpg', emoji: '✨', badge: null }
];

const SECTIONS = [
    { section: 'shields',   title: 'Lunettes shield',        emoji: '🕶️', bg: ['bg-1', 'bg-3', 'bg-2'] },
    { section: 'retro',     title: 'Lunettes rétro',         emoji: '👓', bg: ['bg-2', 'bg-5', 'bg-4'] },
    { section: 'sport',     title: 'Lunettes sport',         emoji: '🏄', bg: ['bg-3', 'bg-6', 'bg-1'] },
    { section: 'snapbacks', title: 'Snapbacks',              emoji: '🧢', bg: ['bg-4', 'bg-1', 'bg-3'] },
    { section: 'fitted',    title: 'Fitted',                 emoji: '👑', bg: ['bg-1', 'bg-4', 'bg-2'] },
    { section: 'dad',       title: 'Dad caps & strapbacks',  emoji: '😌', bg: ['bg-3', 'bg-5', 'bg-4'] },
    { section: 'trucker',   title: 'Trucker',                emoji: '🌅', bg: ['bg-5', 'bg-2', 'bg-6'] },
    { section: 'fivepanel', title: '5-panel & camp caps',    emoji: '🏕️', bg: ['bg-6', 'bg-3', 'bg-1'] },
    { section: 'sportcap',  title: 'Casquettes sport',       emoji: '🏃', bg: ['bg-2', 'bg-4', 'bg-5'] }
];

// Produits li kaybanou f l page lwla – 7tt l id dyalhom hna
const FEATURED = [
    'sh-flamingo',
    'cp-snap-neon',
    'rt-y2k',
    'tr-sunset',
    'sh-laser',
    'ft-crown',
    'sp-beach',
    'fp-print'
];
