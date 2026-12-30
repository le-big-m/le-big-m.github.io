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
    // Zid les produits hna, b had l chkel:
    // { id: 'cap-001', section: 'snapbacks', brand: '...', name: '...', meta: '...', price: null, image: 'images/caps/cap-001.jpg', badge: null },
    { id: 'snap-c-bandana',  section: 'snapbacks', brand: 'Snapback', name: 'Snapback "C" bandana', meta: 'Gris · Bande bandana paisley · Visière simili cuir noir', price: null, image: 'images/caps/snap-c-bandana.jpg', badge: 'New' },
    { id: 'ne-sox-roses',    section: 'fitted',    brand: 'New Era',  name: 'Chicago White Sox roses 59FIFTY', meta: 'Noir · Roses brodées · Visière plate', price: null, image: 'images/caps/ne-sox-roses.jpg', badge: 'New' },
    { id: 'ne-pirates-steel-city', section: 'fitted', brand: 'New Era', name: 'Pittsburgh Pirates "Steel City" 59FIFTY', meta: 'Noir · Squelette pirate brodé · Visière plate', price: null, image: 'images/caps/ne-pirates-steel-city.jpg', spin: Array.from({ length: 36 }, (_, i) => `images/caps/spin/ne-pirates-steel-city/${String(i + 1).padStart(2, '0')}.jpg?v=2`), badge: 'New' },
    { id: 'dad-dragon-gold', section: 'dad',       brand: 'Casquette', name: 'Casquette dragon doré', meta: 'Noir · Dragon doré imprimé · Visière courbée', price: null, image: 'images/caps/dad-dragon-gold.jpg', badge: 'New' },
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

// ---------------------------------------------------------------------
//  MODE APERÇU (simulation): ila PRODUCTS khawi, kanbiyno des rsoum dyal
//  casquettes w lunettes b "Aperçu", bla smiya, bla prix, w ma ytcommandawch.
//  Mnin tzid produits 7a9i9iyin f PRODUCTS, had l'aperçu kaytm7a wa7do.
// ---------------------------------------------------------------------
const PREVIEW_MODE = PRODUCTS.length === 0;
if (PREVIEW_MODE) document.documentElement.classList.add('preview-mode');
if (PREVIEW_MODE) {
    const PREVIEW_ART = {
        snapbacks: ['cp-snap-neon', 'cp-snap-palm', 'cp-snap-graff'],
        shields:   ['sh-flamingo', 'sh-laser', 'sh-ice'],
        fitted:    ['ft-crown', 'ft-flat'],
        retro:     ['rt-round', 'rt-cateye', 'rt-heart'],
        dad:       ['dad-smile', 'dad-cord'],
        sport:     ['sp-run', 'sp-beach'],
        trucker:   ['tr-sunset', 'tr-classic'],
        fivepanel: ['fp-camp', 'fp-print'],
        sportcap:  ['sc-run', 'sc-reflect']
    };
    Object.entries(PREVIEW_ART).forEach(([section, ids]) => ids.forEach(id => PRODUCTS.push({
        id, section, brand: 'LE BIG M', name: 'Aperçu', meta: '',
        price: null, image: null, badge: 'Aperçu', preview: true
    })));
}
