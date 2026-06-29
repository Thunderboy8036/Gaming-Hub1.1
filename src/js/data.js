// GameHub Central Mock Database
// Storing data on the global namespace to prevent CORS issues when running from file:// protocol

window.GameHub = window.GameHub || {};

window.GameHub.gamesData = [
  {
    id: "cyberpunk-2077",
    title: "Cyberpunk 2077",
    genre: "RPG",
    categories: ["Action", "RPG", "Multiplayer"],
    rating: 4.7,
    downloads: "3.5M",
    downloadCount: 3500000,
    isPaid: true,
    price: 59.99,
    coverUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600&auto=format&fit=crop",
    heroUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1553481187-be93c21490a9?q=80&w=800&auto=format&fit=crop"
    ],
    trailerEmbedId: "8X2kIfS6fb8", // Cyberpunk 2077 trailer
    shortDescription: "An open-world, action-adventure RPG set in Night City, a megalopolis obsessed with power, glamour, and body modification.",
    fullDescription: "Cyberpunk 2077 is an open-world, action-adventure RPG set in the megalopolis of Night City, where you play as a cyberpunk mercenary wrapped up in a do-or-die fight for survival. Improved and featuring all-new free additional content, customize your character and playstyle as you take on jobs, build a reputation, and unlock upgrades. The relationships you make and the choices you take will shape the story and the world around you. Legends are made here. What will yours be?",
    isNew: false,
    isTrending: true,
    releaseDate: "2020-12-10",
    features: [
      "Create your own cyberpunk: Become an urban outlaw equipped with cybernetic enhancements and build your legend on the streets of Night City.",
      "Explore the City of the Future: Night City is packed to the brim with things to do, places to see, and people to meet.",
      "Build your own legend: Go on daring adventures and build relationships with unforgettable characters whose fates are shaped by the choices you make."
    ],
    requirements: {
      minimum: {
        os: "Windows 10 64-bit",
        cpu: "Intel Core i7-6700 or AMD Ryzen 5 1600",
        ram: "12 GB",
        gpu: "NVIDIA GeForce GTX 1060 6GB or AMD Radeon RX 580 8GB",
        directx: "Version 12",
        storage: "70 GB SSD available space"
      },
      recommended: {
        os: "Windows 10/11 64-bit",
        cpu: "Intel Core i7-12700 or AMD Ryzen 7 7800X3D",
        ram: "16 GB",
        gpu: "NVIDIA GeForce RTX 2060 SUPER or AMD Radeon RX 5700 XT",
        directx: "Version 12",
        storage: "70 GB SSD NVMe space"
      }
    },
    reviews: [
      { username: "V_NightCity", rating: 5, date: "2026-05-12", comment: "After all updates and the Phantom Liberty DLC, this game is an absolute masterpiece. The city feels incredibly alive, and the graphics are next-gen!" },
      { username: "Netrunner99", rating: 4, date: "2026-06-01", comment: "Amazing story and gameplay mechanics. Visually jaw-dropping on an RTX GPU. A few minor bugs persist but don't break the immersion." }
    ]
  },
  {
    id: "elden-ring",
    title: "Elden Ring",
    genre: "RPG",
    categories: ["RPG", "Action", "Adventure"],
    rating: 4.9,
    downloads: "5.2M",
    downloadCount: 5200000,
    isPaid: true,
    price: 59.99,
    coverUrl: "https://images.unsplash.com/photo-1655821888788-6107699e173b?q=80&w=600&auto=format&fit=crop",
    heroUrl: "https://images.unsplash.com/photo-1655821888788-6107699e173b?q=80&w=1200&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1655821888788-6107699e173b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?q=80&w=800&auto=format&fit=crop"
    ],
    trailerEmbedId: "E3Huy2cdIH0", // Elden Ring trailer
    shortDescription: "Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.",
    fullDescription: "THE NEW FANTASY ACTION RPG. Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between. A vast world where open fields with a variety of situations and huge dungeons with complex and three-dimensional designs are seamlessly connected. As you explore, the joy of discovering unknown and overwhelming threats await you, leading to a high sense of accomplishment.",
    isNew: false,
    isTrending: true,
    releaseDate: "2022-02-25",
    features: [
      "A Vast World Full of Excitement: Seamlessly explore open fields and huge dungeons with intricate layout designs.",
      "Create Your Own Character: Customize your character's appearance, weapons, armor, and magic.",
      "An Epic Drama Born from a Myth: A multilayered story told in fragments. An epic drama in which the various thoughts of the characters intersect."
    ],
    requirements: {
      minimum: {
        os: "Windows 10 64-bit",
        cpu: "Intel Core i5-8400 or AMD Ryzen 3 3300X",
        ram: "12 GB",
        gpu: "NVIDIA GeForce GTX 1060 3GB or AMD Radeon RX 580 4GB",
        directx: "Version 12",
        storage: "60 GB available space"
      },
      recommended: {
        os: "Windows 10/11 64-bit",
        cpu: "Intel Core i7-8700K or AMD Ryzen 5 3600X",
        ram: "16 GB",
        gpu: "NVIDIA GeForce GTX 1070 8GB or AMD Radeon RX Vega 56 8GB",
        directx: "Version 12",
        storage: "60 GB SSD space"
      }
    },
    reviews: [
      { username: "SoulsFanatic", rating: 5, date: "2026-04-18", comment: "The greatest open world game ever designed. Combat, exploration, boss fights, art style—all perfect. Got 200 hours in my first run." },
      { username: "CasualGamer", rating: 5, date: "2026-06-15", comment: "Brutal but fair. The open world lets you explore elsewhere if you get stuck on a boss, which makes it much more accessible than Dark Souls!" }
    ]
  },
  {
    id: "valheim",
    title: "Valheim",
    genre: "Survival",
    categories: ["Survival", "Multiplayer", "Adventure"],
    rating: 4.6,
    downloads: "2.1M",
    downloadCount: 2100000,
    isPaid: true,
    price: 19.99,
    coverUrl: "https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?q=80&w=600&auto=format&fit=crop",
    heroUrl: "https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?q=80&w=1200&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560253023-3ec5d502959f?q=80&w=800&auto=format&fit=crop"
    ],
    trailerEmbedId: "oUx4eGQLC8g", // Valheim trailer
    shortDescription: "A brutal exploration and survival game for 1-10 players, set in a procedurally-generated purgatory inspired by Viking culture.",
    fullDescription: "Valheim is a brutal exploration and survival game for 1-10 players set in a procedurally-generated purgatory inspired by viking culture. Battle, build, and conquer your way to a saga worthy of Odin's patronage! Explore a world shrouded in mystery. Discover distinct environments with unique enemies to battle, resources to gather, and secrets to uncover!",
    isNew: false,
    isTrending: false,
    releaseDate: "2021-02-02",
    features: [
      "Massive Procedural World: Explore lands filled with deep forests, snow-peaked mountains, and dangerous swamps.",
      "Co-op Multiplayer (1-10 players): Play solo or team up with up to 9 allies. Valheim supports player-hosted servers.",
      "Punishing Combat System: Dodge, block, and attack using a wide variety of weapon classes.",
      "Flexible House Building: Construct halls, farms, outposts, and castles with an intuitive snaps building system."
    ],
    requirements: {
      minimum: {
        os: "Windows 7 or later (64-bit)",
        cpu: "Dual Core 2.6 GHz or equivalent",
        ram: "8 GB",
        gpu: "GeForce GTX 950 or Radeon HD 7970",
        directx: "Version 11",
        storage: "2 GB available space"
      },
      recommended: {
        os: "Windows 10 64-bit",
        cpu: "i5 3GHz or Ryzen 5 3GHz",
        ram: "16 GB",
        gpu: "GeForce GTX 1060 or Radeon RX 580",
        directx: "Version 11",
        storage: "2 GB SSD space"
      }
    },
    reviews: [
      { username: "VikingRaider", rating: 5, date: "2026-03-22", comment: "Amazing building mechanics! Surviving with friends and sailing the oceans on a longship feels incredible." },
      { username: "OdinSon", rating: 4, date: "2026-05-19", comment: "Great atmosphere, graphics look blocky but the lighting is breathtaking. Very addictive loop." }
    ]
  },
  {
    id: "minecraft",
    title: "Minecraft",
    genre: "Sandbox",
    categories: ["Sandbox", "Survival", "Multiplayer"],
    rating: 4.8,
    downloads: "12.0M",
    downloadCount: 12000000,
    isPaid: true,
    price: 29.99,
    coverUrl: "https://images.unsplash.com/photo-1605899435973-ca2d1a8861cf?q=80&w=600&auto=format&fit=crop",
    heroUrl: "https://images.unsplash.com/photo-1605899435973-ca2d1a8861cf?q=80&w=1200&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1605899435973-ca2d1a8861cf?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1627856013091-fed6e4e30025?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop"
    ],
    trailerEmbedId: "MmB9b5njVbA", // Minecraft trailer
    shortDescription: "Explore infinite worlds and build everything from the simplest of homes to the grandest of castles.",
    fullDescription: "Minecraft is a game about placing blocks and going on adventures. Explore infinite worlds and build everything from the simplest of homes to the grandest of castles. Play in creative mode with unlimited resources or mine deep into the world in survival mode, crafting weapons and armor to fend off dangerous mobs. Create, explore and survive alone or with friends.",
    isNew: false,
    isTrending: false,
    releaseDate: "2011-11-18",
    features: [
      "Infinite Sandbox World: Procedural voxel generation ensures no two seeds are ever the same.",
      "Creative & Survival Modes: Choose between peaceful crafting or intense survival against skeletons, zombies, and Creepers.",
      "Cross-Platform Multiplayer: Join servers, build together, or compete in minigames with players worldwide."
    ],
    requirements: {
      minimum: {
        os: "Windows 10 64-bit",
        cpu: "Intel Core i3-3210 or AMD A8-7600",
        ram: "4 GB",
        gpu: "Intel HD Graphics 4000 or AMD Radeon R5 series",
        directx: "Version 11",
        storage: "4 GB available space"
      },
      recommended: {
        os: "Windows 10/11 64-bit",
        cpu: "Intel Core i5-4690 or AMD A10-7800",
        ram: "8 GB",
        gpu: "GeForce 700 Series or AMD Radeon Rx 200 Series",
        directx: "Version 11",
        storage: "4 GB SSD space"
      }
    },
    reviews: [
      { username: "BlockBuilder", rating: 5, date: "2026-02-10", comment: "The ultimate sandbox. You can do anything—survive, build cities, create working computers with redstone, or install mods. Infinite replay value." }
    ]
  },
  {
    id: "forza-horizon-5",
    title: "Forza Horizon 5",
    genre: "Racing",
    categories: ["Racing", "Multiplayer", "Action"],
    rating: 4.7,
    downloads: "4.1M",
    downloadCount: 4100000,
    isPaid: true,
    price: 59.99,
    coverUrl: "https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=600&auto=format&fit=crop",
    heroUrl: "https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=1200&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=800&auto=format&fit=crop"
    ],
    trailerEmbedId: "FYH9n37B7Yw", // Forza Horizon 5 trailer
    shortDescription: "Your ultimate Horizon Adventure awaits! Explore the vibrant open-world landscapes of Mexico with limitless, fun driving action.",
    fullDescription: "Lead breathtaking expeditions across the vibrant and ever-evolving open world landscapes of Mexico with limitless, fun driving action in hundreds of the world's greatest cars. Explore a world of striking contrast and beauty. Discover living deserts, lush jungles, historic cities, hidden ruins, pristine beaches, vast canyons and a towering snow-capped volcano. Immerse yourself in a deep campaign with hundreds of challenges that reward you for engaging in the activities you love.",
    isNew: false,
    isTrending: false,
    releaseDate: "2021-11-09",
    features: [
      "Diverse Open World: Explore a massive map of Mexico with deserts, volcanoes, jungles, and historic cities.",
      "Hundreds of Supercars: Drive, upgrade, and customize over 500 licensed real-world vehicles.",
      "Dynamic Weather System: Experience dust storms, tropical downpours, and shifting seasons in real-time."
    ],
    requirements: {
      minimum: {
        os: "Windows 10 (19H1 or newer)",
        cpu: "Intel i5-4460 or AMD Ryzen 3 1200",
        ram: "8 GB",
        gpu: "NVIDIA GTX 970 or AMD RX 470",
        directx: "Version 12",
        storage: "110 GB available space"
      },
      recommended: {
        os: "Windows 10/11 64-bit",
        cpu: "Intel i7-10700K or AMD Ryzen 7 3800XT",
        ram: "16 GB",
        gpu: "NVIDIA RTX 2070 or AMD RX 5700 XT",
        directx: "Version 12",
        storage: "110 GB SSD space"
      }
    },
    reviews: [
      { username: "Gearhead", rating: 5, date: "2026-01-05", comment: "Stunning graphics! Driving feels incredible whether you're using a controller or steering wheel. The sound design is top-tier." }
    ]
  },
  {
    id: "hollow-knight",
    title: "Hollow Knight",
    genre: "Adventure",
    categories: ["Adventure", "Action"],
    rating: 4.9,
    downloads: "1.8M",
    downloadCount: 1800000,
    isPaid: true,
    price: 14.99,
    coverUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600&auto=format&fit=crop",
    heroUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop"
    ],
    trailerEmbedId: "UAO2urG23S4", // Hollow Knight trailer
    shortDescription: "Forge your own path in Hollow Knight! An epic action adventure through a vast ruined kingdom of insects and heroes.",
    fullDescription: "Hollow Knight is a classically styled 2D action adventure across a vast interconnected world. Explore twisting caverns, ancient cities and deadly wastes; battle tainted creatures and befriend bizarre bugs; and solve ancient mysteries at the kingdom's heart. Forge your own path! The world of Hallownest is expansive and open. Choose which paths you take, which enemies you face and find your own way forward.",
    isNew: false,
    isTrending: false,
    releaseDate: "2017-02-24",
    features: [
      "Classic Side-Scrolling Action: Tight controls, dodging, dashing, and slashing through enemies.",
      "Explore a Ruined Kingdom: Discover a massive, atmospheric interconnected world under the earth.",
      "Over 150 Enemies & 40 Bosses: Face epic challenges, fighting ancient lords and beastly creatures."
    ],
    requirements: {
      minimum: {
        os: "Windows 7 (64-bit)",
        cpu: "Intel Core 2 Duo E8400 or AMD Athlon 64 X2 5600+",
        ram: "4 GB",
        gpu: "NVIDIA GeForce 9800 GTX+ (512MB)",
        directx: "Version 10",
        storage: "9 GB available space"
      },
      recommended: {
        os: "Windows 10 64-bit",
        cpu: "Intel Core i5",
        ram: "8 GB",
        gpu: "NVIDIA GeForce GTX 560 or equivalent",
        directx: "Version 11",
        storage: "9 GB available space"
      }
    },
    reviews: [
      { username: "MetroidvaniaKing", rating: 5, date: "2026-03-14", comment: "The music, the hand-drawn art, the level design, and the story are exceptional. Hard but rewarding. Best Metroidvania ever." }
    ]
  },
  {
    id: "hades-ii",
    title: "Hades II",
    genre: "Action",
    categories: ["Action", "RPG"],
    rating: 4.8,
    downloads: "950K",
    downloadCount: 950000,
    isPaid: true,
    price: 29.99,
    coverUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop",
    heroUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?q=80&w=800&auto=format&fit=crop"
    ],
    trailerEmbedId: "g4z5hD4z_mU", // Hades II trailer
    shortDescription: "Battle beyond the Underworld using dark magic to take on the Titan of Time in this spellbinding rogue-like dungeon crawler.",
    fullDescription: "The first-ever sequel from Supergiant Games builds on the best aspects of the original god-like rogue-like dungeon crawler in an all-new, action-packed, endlessly replayable experience rooted in the Underworld of Greek myth and its deep connections to the dawn of witchcraft. As Melinoë, the immortal Princess of the Underworld, explore a larger, deeper mythic world, vanquishing the forces of the Titan of Time with the full might of Olympus behind you.",
    isNew: true,
    isTrending: true,
    releaseDate: "2024-05-06",
    features: [
      "Battle Beyond the Underworld: Spellbinding combat mechanics, witchcraft elements, and dynamic ranged attacks.",
      "Infuse Weapons with Ancient Magick: Harness power from Olympian Gods, from Apollo to Hestia, with complex boons combinations.",
      "Deep Supergiant Narrative: Meet cast of fully-voiced, larger-than-life characters and experience branching dialogue."
    ],
    requirements: {
      minimum: {
        os: "Windows 10 64-bit",
        cpu: "Dual Core 2.4 GHz",
        ram: "8 GB",
        gpu: "GeForce GTX 950 or Radeon R7 360",
        directx: "Version 12",
        storage: "10 GB available space"
      },
      recommended: {
        os: "Windows 10/11 64-bit",
        cpu: "Quad Core 3.0 GHz",
        ram: "16 GB",
        gpu: "GeForce GTX 1060 or Radeon RX 580",
        directx: "Version 12",
        storage: "10 GB SSD space"
      }
    },
    reviews: [
      { username: "MelinoeFan", rating: 5, date: "2026-06-11", comment: "Supergiant did it again! The combat feels even better than the first game. The inclusion of magic and spells adds so much depth." }
    ]
  },
  {
    id: "trackmania",
    title: "Trackmania",
    genre: "Racing",
    categories: ["Racing", "Multiplayer"],
    rating: 4.5,
    downloads: "2.8M",
    downloadCount: 2800000,
    isPaid: false,
    price: 0,
    coverUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=600&auto=format&fit=crop",
    heroUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=800&auto=format&fit=crop"
    ],
    trailerEmbedId: "kL_B6gNlHwM", // Trackmania trailer
    shortDescription: "Trackmania offers you the ultimate racing challenge. Join millions of players and compete against the clock on thousands of user-built tracks.",
    fullDescription: "Trackmania is the biggest and most compelling remake of the legendary racing franchise. Test your skills on creative track loops, speed boosts, and vertical ramps. Compete in daily campaigns, customize your car styles, and join clubs to battle other drivers globally. Free to play, and offering a robust track builder for custom content creators.",
    isNew: false,
    isTrending: false,
    releaseDate: "2020-07-01",
    features: [
      "100% Free-to-Play: Access base maps, seasonal campaigns, and online arcade servers completely free.",
      "Advanced Track Builder: Design insane vertical loops, wallrides, and speed jumps with a rich sandbox editor.",
      "Competitive esports: Compete in matchmaking, cup events, and ranked leagues against international racers."
    ],
    requirements: {
      minimum: {
        os: "Windows 7/8.1/10 (64-bit)",
        cpu: "Intel Core i5-2500K or AMD FX-6100",
        ram: "8 GB",
        gpu: "NVIDIA GeForce GTX 660 or AMD Radeon HD 7870",
        directx: "Version 11",
        storage: "2 GB available space"
      },
      recommended: {
        os: "Windows 10 64-bit",
        cpu: "Intel Core i5-4690K or AMD Ryzen 5 1500X",
        ram: "8 GB",
        gpu: "NVIDIA GeForce GTX 970 or AMD Radeon R9 290X",
        directx: "Version 11",
        storage: "2 GB SSD space"
      }
    },
    reviews: [
      { username: "SpeedyGonzales", rating: 5, date: "2026-05-30", comment: "The physics are incredible. Getting a gold medal requires perfect lines and focus. Extremely satisfying gameplay." }
    ]
  },
  {
    id: "super-tux-kart",
    title: "SuperTuxKart",
    genre: "Racing",
    categories: ["Racing", "Sandbox", "Multiplayer"],
    rating: 4.4,
    downloads: "1.2M",
    downloadCount: 1200000,
    isPaid: false,
    price: 0,
    coverUrl: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=600&auto=format&fit=crop",
    heroUrl: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=1200&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1612287230202-1bf1d85d1bdf?q=80&w=800&auto=format&fit=crop"
    ],
    trailerEmbedId: "zVp6u81Nn4g", // SuperTuxKart trailer
    shortDescription: "A free and open-source 3D kart racing game, featuring a variety of characters, tracks, and modes to play.",
    fullDescription: "SuperTuxKart is a 3D open-source arcade kart racer with a variety of characters, tracks, and game modes to play. The gameplay is fun and competitive, focusing on using items and drifts to get ahead of your opponents. Play with friends split-screen or online in arena battles, capture-the-flag, and time trials.",
    isNew: false,
    isTrending: false,
    releaseDate: "2006-09-01",
    features: [
      "Open-Source & 100% Free: No ads, no microtransactions, completely community-developed.",
      "Story Mode: Face the evil Nolok in grand championship challenges to save the mascot kingdom.",
      "Local & Network Play: Play split-screen up to 4 players or join online multiplayer matches."
    ],
    requirements: {
      minimum: {
        os: "Windows 7 or higher",
        cpu: "Intel Core 2 Duo 1.8 GHz or AMD equivalent",
        ram: "2 GB",
        gpu: "NVIDIA GeForce 8600 or AMD Radeon HD 2600",
        directx: "Version 9.0c",
        storage: "800 MB available space"
      },
      recommended: {
        os: "Windows 10/11 64-bit",
        cpu: "Intel Core i3 or AMD Ryzen 3",
        ram: "4 GB",
        gpu: "NVIDIA GeForce GTX 460 or AMD Radeon HD 6850",
        directx: "Version 10",
        storage: "1 GB available space"
      }
    },
    reviews: [
      { username: "TuxRider", rating: 5, date: "2026-04-03", comment: "Fantastic open-source game. Lots of tracks, and it runs great even on old hardware. Very fun kart racer." }
    ]
  },
  {
    id: "mindustry",
    title: "Mindustry",
    genre: "Sandbox",
    categories: ["Sandbox", "Survival", "Multiplayer"],
    rating: 4.8,
    downloads: "1.9M",
    downloadCount: 1900000,
    isPaid: false,
    price: 0,
    coverUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop",
    heroUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?q=80&w=800&auto=format&fit=crop"
    ],
    trailerEmbedId: "t2Lshx9V3wM", // Mindustry trailer
    shortDescription: "A hybrid tower-defense factory game. Create elaborate supply chains of conveyor belts to feed ammo into your turrets.",
    fullDescription: "Mindustry is a hybrid tower-defense factory game. Create elaborate supply chains of conveyor belts to feed ammo into your turrets, produce materials for construction, and defend your structures from waves of enemies. Play with your friends in cross-platform cooperative multiplayer games, or challenge them in team-based PvP matches.",
    isNew: true,
    isTrending: false,
    releaseDate: "2019-09-27",
    features: [
      "Factory & Resource Automation: Set up complex conveyor grids, fluid piping, and logic micro-processors.",
      "Defend Against Waves: Build turrets, shields, and repair blocks to withstand massive robotic assaults.",
      "Cooperative Campaigns: Conquer two distinct planets (Serpulo and Erekir) with dynamic hexagonal map grids."
    ],
    requirements: {
      minimum: {
        os: "Windows 7/8/10",
        cpu: "Dual Core 2.0 GHz",
        ram: "2 GB",
        gpu: "Intel HD Graphics 3000 or equivalent",
        directx: "Version 9.0c",
        storage: "200 MB available space"
      },
      recommended: {
        os: "Windows 10/11 64-bit",
        cpu: "Quad Core 2.5 GHz",
        ram: "4 GB",
        gpu: "Intel HD Graphics 4000 or equivalent",
        directx: "Version 10",
        storage: "300 MB available space"
      }
    },
    reviews: [
      { username: "FactoryMaster", rating: 5, date: "2026-06-20", comment: "If you like Factorio or tower defense games, this is a must-play. Exceptionally deep mechanics, and it's completely free!" }
    ]
  }
];
