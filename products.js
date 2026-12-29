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
    // Le catalogue est vide pour le moment. Zid les produits hna, b had l chkel:
    // { id: 'cap-001', section: 'snapbacks', brand: '...', name: '...', meta: '...', price: null, image: 'images/caps/cap-001.jpg', badge: null },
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
];
