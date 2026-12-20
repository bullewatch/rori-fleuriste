/* ==========================================================================
   RORI — Données du site fleuriste (Catalogue, Saisons, Ateliers, FR / EN)
   Facilement modifiable par la fleuriste !
   ========================================================================== */

window.RORI_DATA = {
  /* Vraies photographies florales (sources libres Unsplash / Rawpixel / Flickr) */
  illustrations: {
    solaire: `<img class="flora-photo" src="assets/photos/mariage.jpg" alt="Bouquet de fleurs de saison et roses de jardin" loading="lazy" />`,
    sechees: `<img class="flora-photo" src="assets/photos/sechees.jpg" alt="Composition de fleurs séchées en pot céramique" loading="lazy" />`,
    mariage: `<img class="flora-photo" src="assets/photos/mariage_alvin.jpg" alt="Bouquet de mariée artisanal aux fleurs blanches et eucalyptus" loading="lazy" />`,
    atelier: `<img class="flora-photo" src="assets/photos/atelier.jpg" alt="Table d'atelier de fleuriste avec tiges, ciseaux et papier kraft" loading="lazy" />`,
    couronne: `<img class="flora-photo" src="assets/photos/couronne.jpg" alt="Couronne murale artisanale en fleurs séchées et pavots" loading="lazy" />`,
    tulipes: `<img class="flora-photo" src="assets/photos/tulipes.jpg" alt="Botte de tulipes fraîches en vase" loading="lazy" />`,
    champetre: `<img class="flora-photo" src="assets/photos/duo.jpg" alt="Bouquet champêtre de fleurs sauvages dans un pot entouré de toile de jute" loading="lazy" />`,
    vase: `<img class="flora-photo" src="assets/photos/vase.jpg" alt="Vase soliflore minimaliste baigné de lumière" loading="lazy" />`,
    centreTable: `<img class="flora-photo" src="assets/photos/roses.jpg" alt="Renoncules fraîches crème et blush à la boutique" loading="lazy" />`,
    duoVase: `<img class="flora-photo" src="assets/photos/champetre.jpg" alt="Vase artisanal et pivoine sur bois et marbre" loading="lazy" />`
  },

  /* Produits du catalogue fleuriste */
  products: [
    {
      id: 'solaire-mimosa',
      category: 'frais',
      art: 'solaire',
      badge: { fr: 'Signature', en: 'Signature' },
      name: { fr: 'Bouquet Solaire', en: 'Sunlit Bouquet' },
      stems: {
        fr: 'Renoncules crème, mimosa du Var, anémones ivoire & eucalyptus',
        en: 'Cream ranunculus, Var mimosa, ivory anemones & eucalyptus'
      },
      description: {
        fr: 'Notre bouquet emblématique du moment : lumineux, vaporeux et légèrement parfumé, lié à la main dans un papier de lin naturel.',
        en: 'Our signature seasonal arrangement: bright, airy, and delicately scented, hand-tied in raw linen kraft paper.'
      },
      care: {
        fr: 'Recoupez les tiges en biseau sur 2 cm tous les deux jours et changez l’eau fraîche loin des radiateurs.',
        en: 'Trim stems diagonally by 2 cm every two days and refresh cool water away from direct heat.'
      },
      prices: { S: 38, M: 54, L: 74 }
    },
    {
      id: 'botte-tulipes',
      category: 'frais',
      art: 'tulipes',
      badge: { fr: 'Cueillette', en: 'Fresh Pick' },
      name: { fr: 'Botte de Tulipes Françaises', en: 'French Tulip Bunch' },
      stems: {
        fr: 'Tulipes perroquet crème, miel & cuivre d’Île-de-France',
        en: 'Cream, honey & copper parrot tulips from Île-de-France'
      },
      description: {
        fr: 'Des tulipes françaises à tiges dansantes qui continuent de grandir et de se courber avec grâce dans votre vase.',
        en: 'Locally grown French tulips with graceful dancing stems that keep growing gently in your vase.'
      },
      care: {
        fr: 'Peu d’eau froide (5 cm suffisent) dans un vase haut pour soutenir leur port naturel.',
        en: 'Use just 5 cm of cold water in a tall vase to gently support their natural curve.'
      },
      prices: { S: 28, M: 42, L: 58 }
    },
    {
      id: 'herbier-champetre',
      category: 'frais',
      art: 'champetre',
      badge: { fr: 'De saison', en: 'Seasonal' },
      name: { fr: 'Brise Champêtre', en: 'Meadow Breeze' },
      stems: {
        fr: 'Camomille sauvage, pavots d’Islande, nigelles & graminées',
        en: 'Wild chamomile, Iceland poppies, nigella & airy grasses'
      },
      description: {
        fr: 'Une brassée libre comme une cueillette du matin, idéale pour illuminer une table de déjeuner ou offrir sans prétexte.',
        en: 'A free-spirited morning meadow bundle, ideal for a sunlit dining table or a spontaneous gift.'
      },
      care: {
        fr: 'Retirez les feuilles immergées et placez le bouquet dans une pièce lumineuse sans soleil direct.',
        en: 'Keep foliage above the waterline and display in bright indirect light.'
      },
      prices: { S: 36, M: 49, L: 68 }
    },
    {
      id: 'sculpture-sechee',
      category: 'sechees',
      art: 'sechees',
      badge: { fr: 'Durable', en: 'Long-lasting' },
      name: { fr: 'Composition Lunaria', en: 'Lunaria Dried Piece' },
      stems: {
        fr: 'Monnaie du pape nacrée, pavots séchés, avoine dorée & achillée',
        en: 'Pearly lunaria, dried poppy pods, golden oats & yarrow'
      },
      description: {
        fr: 'Séchée tête en bas dans notre arrière-boutique pour conserver toute la délicatesse des teintes parchemin et miel.',
        en: 'Air-dried upside down in our studio to preserve every parchment and honey hue for months.'
      },
      care: {
        fr: 'Sans eau ! Gardez à l’abri de l’humidité et dépoussiérez délicatement au sèche-cheveux air froid.',
        en: 'No water needed. Keep away from humidity and dust gently with cool air.'
      },
      prices: { S: 42, M: 58, L: 78 }
    },
    {
      id: 'couronne-immortelle',
      category: 'couronnes',
      art: 'couronne',
      badge: { fr: 'Fait main', en: 'Handmade' },
      name: { fr: 'Couronne d’Immortelles', en: 'Everlasting Wreath' },
      stems: {
        fr: 'Immortelles jaunes, eucalyptus stabilisé, lin & gypsophile crème',
        en: 'Golden helichrysum, preserved eucalyptus, flax & cream gypsophila'
      },
      description: {
        fr: 'Tressée à la main sur un cercle en laiton fin, prête à suspendre au mur ou sur une porte avec son ruban de coton.',
        en: 'Hand-woven onto a slender brass hoop, ready to hang on a wall or door with its cotton ribbon.'
      },
      care: {
        fr: 'Évitez le plein soleil direct pour préserver les teintes dorées plusieurs années.',
        en: 'Avoid harsh direct sunlight to preserve the golden tones for years.'
      },
      prices: { S: 46, M: 64, L: 86 }
    },
    {
      id: 'soliflore-gres',
      category: 'vases',
      art: 'vase',
      badge: { fr: 'Céramique', en: 'Ceramic' },
      name: { fr: 'Vase Amphore en Grès', en: 'Stoneware Amphora Vase' },
      stems: {
        fr: 'Grès chamotté émail crème mat · tourné en petite série à Montreuil',
        en: 'Speckled matte cream stoneware · small-batch wheel-thrown in Montreuil'
      },
      description: {
        fr: 'Façonné en collaboration avec la céramiste Léa V. pour accueillir aussi bien une branche d’olivier qu’un bouquet RORI.',
        en: 'Created with local ceramicist Léa V. to hold a single olive branch or a full RORI bouquet.'
      },
      care: {
        fr: 'Lavage doux à la main. Chaque pièce présente de légères nuances artisanales uniques.',
        en: 'Gentle hand wash. Each vessel bears subtle one-of-a-kind handmade variations.'
      },
      prices: { S: 44, M: 62, L: 82 }
    },
    {
      id: 'centre-table-poetique',
      category: 'frais',
      art: 'centreTable',
      badge: { fr: 'Table de fête', en: 'Centerpiece' },
      name: { fr: 'Coupe de Table Poétique', en: 'Poetic Table Compote' },
      stems: {
        fr: 'Roses de jardin ivoire, pois de senteur, jasmin & rameaux d’olivier',
        en: 'Ivory garden roses, sweet peas, jasmine vines & olive branches'
      },
      description: {
        fr: 'Composée directement dans une coupe en céramique sans mousse florale (technique kenzan & grillage) pour vos dîners.',
        en: 'Arranged foam-free inside a ceramic compote vessel for effortless, poetic dinner tables.'
      },
      care: {
        fr: 'Ajoutez un filet d’eau fraîche au cœur de la coupe chaque matin.',
        en: 'Top up the compote vessel with a splash of cool water every morning.'
      },
      prices: { S: 65, M: 88, L: 118 }
    },
    {
      id: 'duo-atelier-seche',
      category: 'vases',
      art: 'duoVase',
      badge: { fr: 'Coffret', en: 'Gift Set' },
      name: { fr: 'Duo Vase & Fleurs Séchées', en: 'Vase & Dried Bouquet Duo' },
      stems: {
        fr: 'Vase en grès moucheté + mini-bouquet séché prêt à poser',
        en: 'Speckled stoneware vase + ready-to-style dried mini bouquet'
      },
      description: {
        fr: 'Le cadeau prêt-à-offrir parfait : un accord immédiat entre céramique chaleureuse et tiges séchées françaises.',
        en: 'The effortless ready-to-gift pairing of warm speckled pottery and French dried stems.'
      },
      care: {
        fr: 'Livré avec sa carte manuscrite personnalisée dans notre pochon en coton.',
        en: 'Delivered with a handwritten note inside our signature cotton pouch.'
      },
      prices: { S: 58, M: 76, L: 96 }
    }
  ],

  /* Saisons florales françaises */
  seasons: {
    hiver: {
      label: { fr: 'Hiver', en: 'Winter' },
      intro: {
        fr: 'En hiver, nous travaillons les fleurs ensoleillées du Var et les feuillages persistants qui réchauffent l’atelier.',
        en: 'In winter, we celebrate sun-drenched blooms from southern France and fragrant evergreens.'
      },
      stems: [
        { name: { fr: 'Mimosa du Var', en: 'Var Mimosa' }, origin: { fr: 'Tanneron · Parfum miellé', en: 'Tanneron · Honey scent' } },
        { name: { fr: 'Renoncules Clooney', en: 'Clooney Ranunculus' }, origin: { fr: 'Hyères · Pétales soyeux', en: 'Hyères · Silky petals' } },
        { name: { fr: 'Anémones Mistral', en: 'Mistral Anemones' }, origin: { fr: 'Provence · Cœur profond', en: 'Provence · Deep centers' } },
        { name: { fr: 'Hellébores & Eucalyptus', en: 'Hellebores & Eucalyptus' }, origin: { fr: 'Anjou · Port délicat', en: 'Anjou · Delicate poise' } }
      ]
    },
    printemps: {
      label: { fr: 'Printemps', en: 'Spring' },
      intro: {
        fr: 'Le retour des tiges dansantes d’Île-de-France : tulipes françaises, narcisses odorants et branches fleuries.',
        en: 'Dancing stems return from Île-de-France farms: French tulips, scented narcissus, and blossom branches.'
      },
      stems: [
        { name: { fr: 'Tulipes Perroquet', en: 'Parrot Tulips' }, origin: { fr: 'Val-d’Oise · Couleurs douces', en: 'Val-d’Oise · Soft hues' } },
        { name: { fr: 'Pivoines Sarah Bernhardt', en: 'Garden Peonies' }, origin: { fr: 'Var & Drôme · Généreuses', en: 'Var & Drôme · Lush blooms' } },
        { name: { fr: 'Pois de Senteur', en: 'Sweet Peas' }, origin: { fr: 'Normandie · Notes sucrées', en: 'Normandy · Sweet fragrance' } },
        { name: { fr: 'Fritillaires & Lilas', en: 'Fritillaria & Lilac' }, origin: { fr: 'Île-de-France · Poétiques', en: 'Île-de-France · Poetic' } }
      ]
    },
    ete: {
      label: { fr: 'Été', en: 'Summer' },
      intro: {
        fr: 'Abondance champêtre et tiges gorgées de soleil : camomilles, cosmos, dahlias café au lait et herbes folles.',
        en: 'Sun-warmed meadow abundance: chamomile, cosmos, café au lait dahlias, and airy wild grasses.'
      },
      stems: [
        { name: { fr: 'Dahlias Café au Lait', en: 'Café au Lait Dahlias' }, origin: { fr: 'Yvelines · Veloutés', en: 'Yvelines · Velvety' } },
        { name: { fr: 'Cosmos & Scabieuses', en: 'Cosmos & Scabiosa' }, origin: { fr: 'Essonne · Aériens', en: 'Essonne · Airy stems' } },
        { name: { fr: 'Camomille Matricaire', en: 'Wild Chamomile' }, origin: { fr: 'Touraine · Fraîcheur', en: 'Touraine · Fresh & bright' } },
        { name: { fr: 'Roses de Jardin', en: 'Garden Roses' }, origin: { fr: 'Provence · Parfum ancien', en: 'Provence · Heirloom scent' } }
      ]
    },
    automne: {
      label: { fr: 'Automne', en: 'Autumn' },
      intro: {
        fr: 'Teintes d’ocre, d’olive et de cuivre : chrysanthèmes japonais, baies d’églantier, hortensias patinés et graminées.',
        en: 'Ochre, olive, and copper tones: Japanese chrysanthemums, rosehips, antiqued hydrangea, and plumed grasses.'
      },
      stems: [
        { name: { fr: 'Hortensias Patinés', en: 'Antiqued Hydrangeas' }, origin: { fr: 'Bretagne · Vert & bronze', en: 'Brittany · Moss & bronze' } },
        { name: { fr: 'Chrysanthèmes Araignée', en: 'Spider Chrysanthemums' }, origin: { fr: 'Loire · Sculpturaux', en: 'Loire · Sculptural' } },
        { name: { fr: 'Baies d’Églantier', en: 'Wild Rosehips' }, origin: { fr: 'Bourgogne · Touche cuivrée', en: 'Burgundy · Copper accents' } },
        { name: { fr: 'Monnaie du Pape', en: 'Dried Lunaria' }, origin: { fr: 'Séchée à l’atelier', en: 'Studio-dried' } }
      ]
    }
  },

  /* Abonnements floraux */
  subscriptions: [
    {
      id: 'abo-mensuel',
      tag: { fr: 'Douceur', en: 'Gentle' },
      name: { fr: 'Rythme Mensuel', en: 'Monthly Rhythm' },
      price: 42,
      unit: { fr: '/ bouquet', en: '/ bouquet' },
      featured: false,
      desc: {
        fr: 'Un bouquet de saison chaque premier jeudi du mois, pour suivre le calendrier des fermes françaises.',
        en: 'One seasonal bouquet every first Thursday of the month, following French flower farms.'
      },
      perks: {
        fr: ['Bouquet taille Moyen (valeur 49 €)', 'Retrait atelier ou livraison vélo Paris', 'Pause ou arrêt en 1 clic, sans engagement'],
        en: ['Medium seasonal bouquet (€49 value)', 'Studio pickup or Paris bike delivery', 'Pause or cancel anytime, no lock-in']
      }
    },
    {
      id: 'abo-bimensuel',
      tag: { fr: 'Coup de cœur', en: 'Most Loved' },
      name: { fr: 'Maison Fleurie', en: 'Blooming Home' },
      price: 39,
      unit: { fr: '/ bouquet (2x/mois)', en: '/ bouquet (2x/mo)' },
      featured: true,
      desc: {
        fr: 'Deux livraisons par mois pour garder un intérieur vivant en permanence, avec nos plus belles variétés rares.',
        en: 'Twice-monthly deliveries to keep your home effortlessly alive with our rarest local varieties.'
      },
      perks: {
        fr: ['Bouquet généreux composé selon l’arrivage', 'Livraison vélo cargo offerte dans Paris', '1 vase en grès offert dès le 3e mois'],
        en: ['Generous market-pick bouquet', 'Free cargo-bike delivery across Paris', 'Complimentary stoneware vase on month 3']
      }
    },
    {
      id: 'abo-pro',
      tag: { fr: 'Bureaux & Cafés', en: 'Studios & Cafés' },
      name: { fr: 'Atelier Hebdo Pro', en: 'Weekly Studio Pro' },
      price: 68,
      unit: { fr: '/ semaine', en: '/ week' },
      featured: false,
      desc: {
        fr: 'Conçu pour les restaurants, boutiques, hôtels et studios créatifs souhaitant une signature végétale chaque lundi.',
        en: 'Tailored for restaurants, boutiques, hotels & creative studios seeking fresh botanicals every Monday.'
      },
      perks: {
        fr: ['Installation sur place en vase prêté', 'Reprise et compostage des anciennes tiges', 'Facturation mensuelle simplifiée'],
        en: ['On-site styling in loaned ceramic vessels', 'Composting & vessel swap included', 'Simple consolidated monthly invoice']
      }
    }
  ],

  /* Ateliers créatifs à la boutique */
  workshops: [
    {
      id: 'atelier-bouquet-spiral',
      date: { fr: 'Sam. 9 Jan · 10h30', en: 'Sat Jan 9 · 10:30 AM' },
      spots: 4,
      price: 65,
      name: { fr: 'L’art du bouquet en spirale', en: 'The Art of the Spiral Bouquet' },
      desc: {
        fr: 'Apprenez la technique professionnelle de la vrille, le choix des couleurs et repartez avec votre bouquet d’hiver (2h, thé & madeleines maison inclus).',
        en: 'Master the classic florist spiral technique and color pairing, then take home your winter bouquet (2h, tea & pastries included).'
      }
    },
    {
      id: 'atelier-couronne-sechee',
      date: { fr: 'Dim. 17 Jan · 14h30', en: 'Sun Jan 17 · 2:30 PM' },
      spots: 3,
      price: 72,
      name: { fr: 'Couronne murale en fleurs séchées', en: 'Dried Flower Wall Wreath' },
      desc: {
        fr: 'Composez une couronne asymétrique poétique sur anneau en laiton avec nos immortelles, lunaria et eucalyptus séchés à l’atelier.',
        en: 'Craft a poetic asymmetric brass-hoop wreath with our studio-dried helichrysum, lunaria, and eucalyptus.'
      }
    },
    {
      id: 'atelier-ikebana-kenzan',
      date: { fr: 'Jeu. 21 Jan · 18h30', en: 'Thu Jan 21 · 6:30 PM' },
      spots: 5,
      price: 78,
      name: { fr: 'Composition libre sur kenzan (sans mousse)', en: 'Foam-Free Kenzan Styling' },
      desc: {
        fr: 'Un atelier apaisant en soirée pour sculpter les tiges en équilibre dans une coupe en céramique. Pique-fleur kenzan inclus !',
        en: 'A calming evening session sculpting balanced stems in a ceramic bowl. Japanese brass kenzan frog included!'
      }
    },
    {
      id: 'atelier-duo-parent',
      date: { fr: 'Sam. 30 Jan · 15h00', en: 'Sat Jan 30 · 3:00 PM' },
      spots: 6,
      price: 55,
      name: { fr: 'Herbier poétique & mini-bouquet', en: 'Poetic Herbarium & Mini Bouquet' },
      desc: {
        fr: 'Découverte des fleurs françaises de saison, pressage botanique sur papier texturé et composition d’un petit bouquet à emporter.',
        en: 'Explore seasonal French stems, press botanicals on textured cotton paper, and tie a petite bouquet to bring home.'
      }
    }
  ],

  /* Traductions complètes de l'interface (FR / EN) */
  i18n: {
    fr: {
      ctaCorner: 'Panier',
      nav: ['Bouquets', 'Saisons', 'Mariages', 'Abonnements', 'Ateliers', "L'Atelier"],
      leftTitle: 'À l’atelier',
      leftMenu: [
        { label: 'Bouquets de saison', target: '#bouquets', filter: 'frais' },
        { label: 'Tiges à la botte', target: '#bouquets', filter: 'frais' },
        { label: 'Fleurs séchées', target: '#bouquets', filter: 'sechees' },
        { label: 'Couronnes & herbiers', target: '#bouquets', filter: 'couronnes' },
        { label: 'Vases en grès', target: '#bouquets', filter: 'vases' },
        { label: 'Bouquet sur-mesure', target: '#saisons', filter: null },
        { label: 'Fleurs du moment', target: '#saisons', filter: null },
        { label: 'Abonnement mensuel', target: '#abonnements', filter: null },
        { label: 'Mariages & décors', target: '#evenements', filter: null },
        { label: 'Ateliers créatifs', target: '#ateliers', filter: null },
        { label: 'Livraison vélo · Paris', target: '#contact', filter: null }
      ],
      curved1: 'Atelier floral artisanal & poétique',
      curved2: 'Fleurs françaises de saison, liées à la main',
      curved3: 'Paris 11e · Click & Collect · Livraison vélo',
      blobTitle: 'Fleuriste engagée',
      blobLine1: 'Des tiges françaises et de saison, choisies chaque matin auprès de fermes locales.',
      blobLine2: 'Zéro mousse florale, papier en lin brut et créations pensées comme des tableaux vivants.',
      blobStatus: 'Ouvert · 9h30 – 19h30',
      peekCards: [
        { title: 'Bouquets frais', sub: 'Dès 28 €', desc: 'Cueillettes de saison liées à la main chaque matin.', cta: 'Voir les bouquets', target: '#bouquets', filter: 'frais' },
        { title: 'Fleurs séchées', sub: 'Durables', desc: 'Compositions et couronnes séchées lentement à l’atelier.', cta: 'Explorer le séché', target: '#bouquets', filter: 'sechees' },
        { title: 'Mariages', sub: 'Sur-mesure', desc: 'Décors organiques, arches et tables poétiques partout en France.', cta: 'Demander un devis', target: '#evenements', filter: null },
        { title: 'Ateliers', sub: 'Places ouvertes', desc: 'Apprenez la spirale, les couronnes et le travail sur kenzan.', cta: 'Réserver une date', target: '#ateliers', filter: null }
      ],
      shopEyebrow: 'Fait main chaque matin',
      shopTitle: 'La Boutique de Saison',
      shopSub: 'Choisissez la taille de votre bouquet : nous le lions à la commande avec les plus belles tiges du jour.',
      filters: { all: 'Tout voir', frais: 'Bouquets frais', sechees: 'Fleurs séchées', couronnes: 'Couronnes', vases: 'Vases & Coffrets' },
      sizes: { S: 'Petit', M: 'Moyen', L: 'Généreux' },
      addToCart: 'Ajouter',
      detailsBtn: 'Détails',
      seasonsEyebrow: 'Circuit court & 100 % français',
      seasonsTitle: 'Au fil des saisons',
      composerTitle: 'Composer sur-mesure',
      composerLead: 'Dites-nous votre palette et la taille souhaitée, RORI crée votre bouquet unique du jour.',
      paletteLabel: 'Palette de couleurs',
      palettes: [
        { id: 'creme', label: 'Crème & Olive', colors: ['#FDF0D2', '#F7D998', '#6C7A45'] },
        { id: 'miel', label: 'Miel & Cuivre', colors: ['#F7D998', '#D58651', '#8F7E3B'] },
        { id: 'champetre', label: 'Jardin Doux', colors: ['#FDF0D2', '#E9B97A', '#504212'] }
      ],
      sizeLabel: 'Format du bouquet',
      wrapLabel: 'Finition',
      wraps: [
        { id: 'lin', label: 'Papier lin brut (inclus)', extra: 0 },
        { id: 'vase', label: 'Avec vase en grès (+24 €)', extra: 24 }
      ],
      addCustomBtn: 'Ajouter mon bouquet',
      subsEyebrow: 'Fleurir le quotidien',
      subsTitle: 'Abonnements Floraux',
      subsSub: 'Recevez ou offrez la poésie des saisons sans y penser. Flexible et sans engagement.',
      chooseSub: 'Choisir cet abonnement',
      workshopsEyebrow: 'Les mains dans les tiges',
      workshopsTitle: 'Nos Ateliers à la Boutique',
      workshopsSub: 'En petit comité (8 personnes max) autour de notre grande table en bois, rue de la Fontaine au Roi.',
      spotsLeft: 'places restantes',
      bookWorkshop: 'Réserver ma place',
      eventsEyebrow: 'Mariages, dîners & scénographies',
      eventsTitle: 'Fleurir vos moments précieux',
      eventsText: 'Nous imaginons des décors floraux vivants, sans mousse plastique, qui respectent l’architecture de votre lieu et la saison de votre célébration.',
      eventsBullets: [
        '✿ Bouquet de mariée, boutonnières & couronnes',
        '✿ Arches aériennes, allées et centres de table en céramique',
        '✿ Scénographies pour dîners privés, lancements & shootings'
      ],
      formName: 'Votre nom',
      formEmail: 'Email',
      formType: 'Type d’événement',
      formDate: 'Date souhaitée',
      formBudget: 'Budget floral estimé',
      formMsg: 'Parlez-nous de votre lieu, vos envies, votre palette...',
      formSubmit: 'Envoyer ma demande de devis',
      formSuccess: 'Merci ! Votre demande a bien été transmise à RORI. Camille vous répondra sous 48h ouvrées avec une première esquisse d’ambiance.',
      atelierEyebrow: 'Passer nous voir',
      atelierTitle: 'L’Atelier RORI · Paris 11e',
      atelierSub: '24 rue de la Fontaine au Roi, 75011 Paris — Métro Goncourt ou République.',
      hoursTitle: 'Horaires d’ouverture',
      hoursRows: [
        ['Mardi – Vendredi', '9h30 – 19h30'],
        ['Samedi', '9h30 – 19h30'],
        ['Dimanche', '10h00 – 14h00'],
        ['Lundi', 'Fermé (cueillette & préparation)']
      ],
      deliveryNote: 'Click & Collect gratuit en 2h · Livraison douce à vélo cargo dans tout Paris (8 €) et petite couronne.',
      mapTitle: 'Quartier Goncourt · Canal Saint-Martin',
      mapSub: 'Retrait express sur place ou livraison vélo du mardi au dimanche matin.',
      cartTitle: 'Votre Panier Floral',
      cartEmpty: 'Votre panier est encore tout léger. Découvrez nos bouquets de saison pour le fleurir !',
      deliveryPickup: 'Retrait atelier (Gratuit)',
      deliveryBike: 'Livraison vélo Paris (8 €)',
      dateLabel: 'Date souhaitée',
      slotLabel: 'Créneau',
      noteLabel: 'Petit mot manuscrit (offert)',
      notePlaceholder: 'Ex : Bon anniversaire ma douce, mille fleurs pour toi...',
      subtotal: 'Sous-total',
      shipping: 'Livraison',
      free: 'Offerte',
      total: 'Total',
      checkoutBtn: 'Valider ma commande',
      receiptTitle: 'Merci pour votre commande !',
      receiptSub: 'Nous préparons vos fleurs avec le plus grand soin à l’atelier.',
      newOrderBtn: 'Continuer ma visite',
      careTitle: 'Conseils d’entretien RORI',
      toastAdded: 'Ajouté au panier floral !',
      footerCopy: '© 2026 RORI Atelier Floral · Fleurs françaises de saison & zéro mousse florale',
      evTypes: ['Mariage', 'Dîner / Réception privée', 'Scénographie marque / Shooting', 'Deuil & Hommage floral'],
      evMsgPlaceholder: 'Ex : Mariage champêtre en juin en Normandie, 80 invités, teintes crème, olive et miel...'
    },
    en: {
      ctaCorner: 'Basket',
      nav: ['Bouquets', 'Seasons', 'Weddings', 'Subscriptions', 'Workshops', 'The Studio'],
      leftTitle: 'In the studio',
      leftMenu: [
        { label: 'Seasonal bouquets', target: '#bouquets', filter: 'frais' },
        { label: 'Single-variety bunches', target: '#bouquets', filter: 'frais' },
        { label: 'Dried flowers', target: '#bouquets', filter: 'sechees' },
        { label: 'Wreaths & herbariums', target: '#bouquets', filter: 'couronnes' },
        { label: 'Stoneware vases', target: '#bouquets', filter: 'vases' },
        { label: 'Bespoke bouquet', target: '#saisons', filter: null },
        { label: 'Stems of the month', target: '#saisons', filter: null },
        { label: 'Monthly subscription', target: '#abonnements', filter: null },
        { label: 'Weddings & styling', target: '#evenements', filter: null },
        { label: 'Floral workshops', target: '#ateliers', filter: null },
        { label: 'Paris bike delivery', target: '#contact', filter: null }
      ],
      curved1: 'Artisanal & poetic floral studio',
      curved2: 'Seasonal French blooms, hand-tied daily',
      curved3: 'Paris 11th · Click & Collect · Bike Delivery',
      blobTitle: 'Thoughtful Floristry',
      blobLine1: 'Seasonal French-grown stems chosen every morning from local flower farms.',
      blobLine2: '100% foam-free mechanics, raw linen wrap, and arrangements composed like living paintings.',
      blobStatus: 'Open · 9:30 AM – 7:30 PM',
      peekCards: [
        { title: 'Fresh Bouquets', sub: 'From €28', desc: 'Seasonal blooms hand-tied fresh every morning.', cta: 'Browse bouquets', target: '#bouquets', filter: 'frais' },
        { title: 'Dried Blooms', sub: 'Lasting', desc: 'Sculptural pieces & wreaths air-dried in our studio.', cta: 'Explore dried', target: '#bouquets', filter: 'sechees' },
        { title: 'Weddings', sub: 'Bespoke', desc: 'Organic arches, bridal bouquets & poetic tablescapes.', cta: 'Request a quote', target: '#evenements', filter: null },
        { title: 'Workshops', sub: 'Seats open', desc: 'Learn spiral tying, dried wreaths & kenzan styling.', cta: 'Book a date', target: '#ateliers', filter: null }
      ],
      shopEyebrow: 'Hand-tied every morning',
      shopTitle: 'Seasonal Flower Shop',
      shopSub: 'Choose your bouquet size — each piece is crafted to order with the freshest stems of the day.',
      filters: { all: 'View all', frais: 'Fresh Bouquets', sechees: 'Dried Flowers', couronnes: 'Wreaths', vases: 'Vases & Sets' },
      sizes: { S: 'Petite', M: 'Medium', L: 'Generous' },
      addToCart: 'Add',
      detailsBtn: 'Details',
      seasonsEyebrow: '100% locally grown in France',
      seasonsTitle: 'Through the Seasons',
      composerTitle: 'Bespoke Bouquet Builder',
      composerLead: 'Pick your palette and size — RORI will compose a one-of-a-kind bouquet of the day.',
      paletteLabel: 'Color Palette',
      palettes: [
        { id: 'creme', label: 'Cream & Olive', colors: ['#FDF0D2', '#F7D998', '#6C7A45'] },
        { id: 'miel', label: 'Honey & Copper', colors: ['#F7D998', '#D58651', '#8F7E3B'] },
        { id: 'champetre', label: 'Soft Meadow', colors: ['#FDF0D2', '#E9B97A', '#504212'] }
      ],
      sizeLabel: 'Bouquet Size',
      wrapLabel: 'Finishing Touch',
      wraps: [
        { id: 'lin', label: 'Raw linen wrap (included)', extra: 0 },
        { id: 'vase', label: 'With stoneware vase (+€24)', extra: 24 }
      ],
      addCustomBtn: 'Add custom bouquet',
      subsEyebrow: 'Blooms on repeat',
      subsTitle: 'Floral Subscriptions',
      subsSub: 'Receive or gift the rhythm of the seasons effortlessly. Flexible and cancel-anytime.',
      chooseSub: 'Choose plan',
      workshopsEyebrow: 'Hands in the stems',
      workshopsTitle: 'Studio Workshops',
      workshopsSub: 'Intimate 8-guest sessions around our wooden workbench in Paris 11th.',
      spotsLeft: 'spots left',
      bookWorkshop: 'Reserve seat',
      eventsEyebrow: 'Weddings, dinners & set design',
      eventsTitle: 'Flowers for Life’s Celebrations',
      eventsText: 'We craft living, foam-free floral installations tailored to your venue’s architecture and the exact blooms in season.',
      eventsBullets: [
        '✿ Bridal bouquets, boutonnieres & floral crowns',
        '✿ Airy ceremony arches & ceramic table compotes',
        '✿ Private dinners, brand launches & editorial shoots'
      ],
      formName: 'Your name',
      formEmail: 'Email',
      formType: 'Event type',
      formDate: 'Target date',
      formBudget: 'Estimated floral budget',
      formMsg: 'Tell us about your venue, mood, and color palette...',
      formSubmit: 'Send quote inquiry',
      formSuccess: 'Thank you! Your inquiry is in our studio inbox. Camille will reply within 48 business hours with an initial mood direction.',
      atelierEyebrow: 'Come say bonjour',
      atelierTitle: 'RORI Studio · Paris 11th',
      atelierSub: '24 rue de la Fontaine au Roi, 75011 Paris — Metro Goncourt or République.',
      hoursTitle: 'Opening Hours',
      hoursRows: [
        ['Tuesday – Friday', '9:30 AM – 7:30 PM'],
        ['Saturday', '9:30 AM – 7:30 PM'],
        ['Sunday', '10:00 AM – 2:00 PM'],
        ['Monday', 'Closed (farm sourcing & prep)']
      ],
      deliveryNote: 'Free 2-hour Click & Collect · Gentle cargo-bike delivery across Paris (€8) & inner suburbs.',
      mapTitle: 'Goncourt · Canal Saint-Martin',
      mapSub: 'Express studio pickup or bike delivery Tuesday through Sunday morning.',
      cartTitle: 'Your Flower Basket',
      cartEmpty: 'Your basket is still empty. Explore our seasonal blooms to fill it with flowers!',
      deliveryPickup: 'Studio Pickup (Free)',
      deliveryBike: 'Paris Bike Delivery (€8)',
      dateLabel: 'Preferred date',
      slotLabel: 'Time slot',
      noteLabel: 'Handwritten card note (complimentary)',
      notePlaceholder: 'E.g. Happy birthday, sending you sunshine and blooms...',
      subtotal: 'Subtotal',
      shipping: 'Delivery',
      free: 'Free',
      total: 'Total',
      checkoutBtn: 'Place order',
      receiptTitle: 'Thank you for your order!',
      receiptSub: 'We will prepare your blooms with utmost care in our studio.',
      newOrderBtn: 'Keep browsing',
      careTitle: 'RORI Care Notes',
      toastAdded: 'Added to your flower basket!',
      footerCopy: '© 2026 RORI Floral Studio · Seasonal French blooms & 100% foam-free',
      evTypes: ['Wedding', 'Private Dinner / Party', 'Brand Set Design / Shoot', 'Sympathy & Floral Tribute'],
      evMsgPlaceholder: 'E.g. Countryside wedding in June, 80 guests, warm cream, olive and honey palette...'
    }
  }
};
