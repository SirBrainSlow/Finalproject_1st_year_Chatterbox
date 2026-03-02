/* =============================================
   CHATTERBOX REVIEWS — script.js
   ============================================= */

// ---- SIDEBAR ----
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('active');
  document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
}

function navTo(id) {
  toggleSidebar();
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, 300);
}

// ---- NAVBAR SCROLL ----
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// ---- SMOOTH SCROLL FOR NAV LINKS ----
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const id = link.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// =============================================
// FILTER PILLS
// =============================================
document.querySelectorAll('.filter-pills .pill').forEach(pill => {
  pill.addEventListener('click', () => {
    pill.classList.toggle('active');
    updateSelectionDisplay();
  });
});

function updateSelectionDisplay() {
  const container = document.getElementById('finderSelections');
  if (!container) return;
  const active = document.querySelectorAll('.filter-pills .pill.active');
  container.innerHTML = '';
  active.forEach(p => {
    const chip = document.createElement('span');
    chip.className = 'sel-chip';
    chip.textContent = p.textContent;
    container.appendChild(chip);
  });
}

// =============================================
// GAME DATABASE
// =============================================
const GAMES = [
  {
    id: 'gfl',
    name: 'Girls Frontline 2 : Exilium',
    genre: ['strategy', 'rpg'],
    platform: ['mobile', 'pc'],
    playstyle: ['singleplayer'],
    length: ['long'],
    difficulty: ['normal'],
    rating: 4,
    ratingText: '4.0',
    icon: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3308670/2e15a9d88df1fc189c04999ce9921db89f853d4a/capsule_616x353.jpg?t=1741082524',
    color: 'linear-gradient(135deg, #2e002e, #5c005c)',
    genreLabel: 'Tactical RPG',
    platformLabel: 'Mobile / PC',
    description: 'A continuation of the first Girls Frontline, in a new location and some timeskip (10 years after the first game), the game features several new characters but you will mostly see several familiar faces, and a deep storyline.',
    review: 'I been waiting for this game for a long time, and I can say that it doesn\'t disappoint, the game has a very good story, and the gameplay is also very good.',
    tags: ['Gacha', 'X-com style', 'Tactical', 'Anime-Style']
  },
  {
    id: 'factorio',
    name: 'Factorio',
    genre: ['strategy', 'automation', 'Absolute cinema'],
    platform: ['pc'],
    playstyle: ['singleplayer', 'coop'],
    length: ['long', 'endless'],
    difficulty: ['normal', 'hard'],
    rating: 5,
    ratingText: '5.0',
    icon: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/427520/header.jpg?t=1763986204',
    color: 'linear-gradient(135deg, #002e1a, #005c3a)',
    genreLabel: 'Factory Building',
    platformLabel: 'PC',
    description: 'Factorio is a game about building a factory and finding a way to make it most efficient as possible, or just make a spaghetti, it\'s depend on the player\'s playstyle.',
    review: 'Factorio is a masterpiece of game design. I been playing it for over 100 hours and it still feels engaging. The challenge of automating a componet while managing resources is incredibly satisfying, with that said, THE FACTORY MUST GROW.',
    tags: ['Automation', 'Strategy', 'Simulation', 'Complex']
  },
  {
    id: 'elden',
    name: 'Elden Ring',
    genre: ['action', 'rpg'],
    platform: ['pc', 'ps5', 'xbox'],
    playstyle: ['singleplayer', 'multiplayer'],
    length: ['long'],
    difficulty: ['hard', 'hardcore'],
    rating: 5,
    ratingText: '5.0',
    icon: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/page_bg_raw.jpg?t=1767883716',
    color: 'linear-gradient(135deg, #1a0a2e, #2d1b69)',
    genreLabel: 'Action RPG',
    platformLabel: 'PC / PS5 / Xbox',
    description: 'Elden Ring is an action RPG developed by FromSoftware and published by Bandai Namco, with world-building by George R.R. Martin and Hidetaka Miyazaki. Set in the Lands Between, players explore a vast open world filled with dragons, seriously there are too many dragons, help. The game blends FromSoftware\'s signature challenging combat with unprecedented exploration freedom.',
    review: 'Elden Ring is nothing short of a masterpiece. FromSoftware has taken everything that made their Souls games legendary and opened it up to a breathtaking open world that rewards curiosity at every turn. The combat is precise and brutal, the lore is hauntingly beautiful, and the sense of discovery never fades. This is the gold standard of open-world RPGs. Essential.',
    tags: ['Open World', 'Challenging', 'Dark Fantasy', '80-120h']
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk 2077',
    genre: ['action', 'rpg'],
    platform: ['pc', 'ps5', 'xbox'],
    playstyle: ['singleplayer'],
    length: ['long'],
    difficulty: ['normal', 'hard'],
    rating: 4,
    ratingText: '4.0',
    icon: 'https://dl.lnwfile.com/22ztw0.webp',
    color: 'linear-gradient(135deg, #001a2e, #003d5c)',
    genreLabel: 'Action RPG',
    platformLabel: 'PC / PS5 / Xbox',
    description: 'Cyberpunk 2077 is a narrative-driven open-world action RPG set in the dark future metropolis of Night City. Play as V, a mercenary outlaw going after a one-of-a-kind implant that is the key to immortality. The game features deep character customization, a gripping noir storyline, and a densely packed urban world teeming with life.',
    review: 'After a rocky launch, Cyberpunk 2077 has transformed into a phenomenal game. The Phantom Liberty expansion pushed it to new heights, and Night City feels alive like no other game world. The story is gripping, the choices matter, and the action is slick. A true redemption arc — both for the game and the protagonist.',
    tags: ['Open World', 'Story-Rich', 'Sci-Fi', '60-80h']
  },
  {
    id: 'zelda',
    name: 'Zelda: Tears of the Kingdom',
    genre: ['adventure', 'rpg'],
    platform: ['switch'],
    playstyle: ['singleplayer'],
    length: ['long'],
    difficulty: ['normal'],
    rating: 5,
    ratingText: '5.0',
    icon: 'https://www.nintendo.com/eu/media/images/assets/nintendo_switch_2_games/thelegendofzeldatearsofthekingdomnintendoswitch2edition/2x1_HP_NSwitch2_TLoZTotKN_image1280w.jpg',
    color: 'linear-gradient(135deg, #0a2e00, #1a5200)',
    genreLabel: 'Action Adventure',
    platformLabel: 'Nintendo Switch',
    description: 'The Legend of Zelda: Tears of the Kingdom expands upon Breath of the Wild by adding the sky islands of Hyrule and an underground realm, while introducing revolutionary new abilities including Ultrahand, Fuse, Ascend, and Recall. The game lets players construct machines and devices of incredible complexity to solve puzzles and explore.',
    review: 'Nintendo once again defies expectations. Tears of the Kingdom doesn\'t just build on Breath of the Wild — it reimagines what sandbox adventure games can be. The Ultrahand ability alone produces moments of pure creative joy. The world is deeper, the story is more emotional, and the freedom is unparalleled. A once-in-a-generation achievement.',
    tags: ['Sandbox', 'Creative', 'Adventure', '80h+']
  },
  {
    id: 'hades',
    name: 'Hades II',
    genre: ['action', 'roguelike'],
    platform: ['pc', 'switch'],
    playstyle: ['singleplayer'],
    length: ['endless'],
    difficulty: ['normal', 'hard'],
    rating: 5,
    ratingText: '5.0',
    icon: 'https://cdn1.epicgames.com/min/offer/2560x1440-2560x1440-5e710b93049cbd2125cf0261dcfbf943.jpg',
    color: 'linear-gradient(135deg, #2e0a00, #5c1800)',
    genreLabel: 'Roguelike Action',
    platformLabel: 'PC / Switch',
    description: 'Hades II is the sequel to the acclaimed Hades by Supergiant Games. Playing as Melinoë, immortal Princess of the Underworld, you battle through procedurally generated realms to reach the Titan of Time. The game expands the boon system, introduces new mechanics, and delivers an equally compelling narrative through its groundbreaking approach to storytelling through repetition.',
    review: 'Supergiant has done the impossible: made a sequel that surpasses the original in almost every way. The combat has more depth, the characters are even more memorable, and the mythological world-building is stunningly realized. Each run feels fresh yet purposeful. Hades II in Early Access is already better than most finished games.',
    tags: ['Roguelike', 'Endless Replayability', 'Mythology', 'Fast-Paced']
  },
  {
    id: 'bg3',
    name: "Baldur's Gate 3",
    genre: ['rpg', 'strategy'],
    platform: ['pc', 'ps5', 'xbox'],
    playstyle: ['singleplayer', 'coop', 'multiplayer'],
    length: ['long'],
    difficulty: ['normal', 'hard'],
    rating: 5,
    ratingText: '5.0',
    icon: 'https://image.api.playstation.com/vulcan/ap/rnd/202302/2321/3098481c9164bb5f33069b37e49fba1a572ea3b89971ee7b.jpg',
    color: 'linear-gradient(135deg, #0d0221, #2d0e5e)',
    genreLabel: 'RPG / Turn-Based',
    platformLabel: 'PC / PS5 / Xbox',
    description: "Baldur's Gate 3 is a story-rich, party-based RPG set in the universe of Dungeons & Dragons. Created by Larian Studios, it thrusts players into a world threatened by darkness where every decision matters. The game features deep tactical combat, over 170 hours of hand-crafted content, and remarkable reactivity to player choices.",
    review: "Baldur's Gate 3 is a monumental achievement in RPG design. Larian Studios has crafted a world that is reactive, rich, and endlessly surprising. Every playthrough reveals new content, new dialogue options, new storylines. The tactical combat is deeply satisfying, the companions are unforgettable, and the writing is consistently brilliant. This is the definitive RPG experience of this generation — possibly ever.",
    tags: ['Deep Story', 'Tactical', 'Co-op', '100h+', 'D&D']
  },
  {
    id: 'disco',
    name: 'Disco Elysium',
    genre: ['rpg', 'adventure'],
    platform: ['pc', 'ps5'],
    playstyle: ['singleplayer'],
    length: ['medium'],
    difficulty: ['casual', 'normal'],
    rating: 5,
    ratingText: '5.0',
    icon: 'https://static3.srcdn.com/wordpress/wp-content/uploads/2020/12/Disco-Elysium-The-Final-Cut-Announced.jpg',
    color: 'linear-gradient(135deg, #1a0a00, #3d1a00)',
    genreLabel: 'Detective RPG',
    platformLabel: 'PC / PS5',
    description: 'Disco Elysium is a groundbreaking open-world role playing game. You\'re a detective with a unique skill system at your disposal and a whole city to carve your path across. Interrogate unforgettable characters, discover shady dealings through a city in the grip of transition, and maybe—just maybe—solve the case.',
    review: 'Disco Elysium is unlike anything else in gaming. It dispenses with combat almost entirely, replacing it with the most extraordinary dialogue system ever conceived. Your detective\'s inner voices — representing different psychological faculties — argue, advise, and undermine you constantly. The writing is Nobel Prize-worthy. A true art game that proves the medium has untapped potential.',
    tags: ['Literary', 'Unique', 'Detective', 'No Combat', '25-40h']
  },
  {
    id: 'hollow',
    name: 'Hollow Knight',
    genre: ['adventure', 'action'],
    platform: ['pc', 'switch', 'ps5', 'xbox'],
    playstyle: ['singleplayer'],
    length: ['medium'],
    difficulty: ['hard'],
    rating: 5,
    ratingText: '5.0',
    icon: 'https://miro.medium.com/0*8l47SUWVHilD_gGC.jpg',
    color: 'linear-gradient(135deg, #0a0a1a, #1a1a40)',
    genreLabel: 'Metroidvania',
    platformLabel: 'PC / Switch / PS5 / Xbox',
    description: 'Hollow Knight is a challenging 2D action-adventure set in Hallownest, a vast ruined kingdom of insects and heroes. Forge your own path through a vast underground world teeming with beautiful art, intricate lore, and ferocious bosses. The game features over 40 hours of gameplay, hand-crafted challenges, and an atmospheric world that gradually reveals its secrets.',
    review: 'Team Cherry\'s debut is a triumph of indie game development. Hollow Knight\'s insect kingdom is rendered with breathtaking hand-drawn art, and the world is enormous, mysterious, and perfectly interconnected. The combat is punchy and precise, the bosses are brilliantly designed, and the melancholic atmosphere is utterly captivating. One of the greatest 2D games ever made.',
    tags: ['Hand-Drawn', 'Atmospheric', 'Challenging', 'Metroidvania', '40h+']
  },
  {
    id: 'returnal',
    name: 'Returnal',
    genre: ['action', 'roguelike', 'horror'],
    platform: ['ps5', 'pc'],
    playstyle: ['singleplayer'],
    length: ['medium'],
    difficulty: ['hard', 'hardcore'],
    rating: 4,
    ratingText: '4.5',
    icon: 'https://i.ytimg.com/vi_webp/7tO6sq3gJyI/maxresdefault.webp',
    color: 'linear-gradient(135deg, #000a1a, #001a3d)',
    genreLabel: 'Roguelike Shooter',
    platformLabel: 'PS5 / PC',
    description: 'Returnal is a third-person roguelike shooter from Housemarque. After crash-landing on a shape-shifting alien world, Selene must search through the remains of a past mission to find her way home. Lone and with no way out, she faces the harsh conditions of an ever-changing world. Each time she dies, the cycle begins again.',
    review: 'Returnal is one of the most intense gaming experiences available. The bullet-hell combat combined with roguelike progression creates a loop that is simultaneously punishing and compelling. The mystery narrative unfolds beautifully across dozens of deaths. Not for the faint-hearted, but those who persist will be rewarded with one of the most thrilling games of the generation.',
    tags: ['Difficult', 'Sci-Fi Horror', 'Roguelike', 'PS5 Showcase', '20-40h']
  },
  {
    id: 'celeste',
    name: 'Celeste',
    genre: ['adventure', 'puzzle'],
    platform: ['pc', 'switch', 'ps5', 'xbox'],
    playstyle: ['singleplayer'],
    length: ['short', 'medium'],
    difficulty: ['hard'],
    rating: 5,
    ratingText: '5.0',
    icon: 'https://assets.nintendo.com/image/upload/q_auto/f_auto/store/software/switch/70010000006442/691ba3e0801180a9864cc8a7694b6f98097f9d9799bc7e3dc6db92f086759252',
    color: 'linear-gradient(135deg, #1a0a1a, #3d103d)',
    genreLabel: 'Precision Platformer',
    platformLabel: 'PC / Switch / PS5 / Xbox',
    description: 'Celeste is a masterfully crafted platformer about climbing a mountain while exploring a story about self-doubt and perseverance. Help Madeline survive her journey to the top of Celeste Mountain in this super-tight, hand-crafted platformer from the creators of TowerFall.',
    review: 'Celeste is a small game with an enormous heart. The platforming mechanics are as tight and responsive as any game ever made, with each room feeling like a perfectly engineered challenge. But what elevates Celeste above its peers is the story — a genuinely moving exploration of anxiety and self-acceptance wrapped in pixel art glory. A masterpiece of the form, with that said I genuinely have no idea what is game is even about.',
    tags: ['Platformer', 'Heartfelt Story', 'Challenging', 'Indie Gem', '10-30h']
  },
  {
    id: 'ff7',
    name: 'Final Fantasy VII Rebirth',
    genre: ['action', 'rpg', 'adventure'],
    platform: ['ps5'],
    playstyle: ['singleplayer'],
    length: ['long'],
    difficulty: ['normal', 'hard'],
    rating: 5,
    ratingText: '4.5',
    icon: 'https://cdn1.epicgames.com/offer/e9a679451d094c1ba3d008b6a01adec5/EGS_FINALFANTASYVIIREBIRTH_SquareEnix_S1_2560x1440-e254f978084058f898118dc49728d04c',
    color: 'linear-gradient(135deg, #001a2e, #004a7c)',
    genreLabel: 'Action JRPG',
    platformLabel: 'PS5',
    description: 'Final Fantasy VII Rebirth is the second part of a trilogy of games based on the iconic original Final Fantasy VII. Cloud and his companions venture beyond the boundaries of Midgar and into the wider world, discovering new places and facing new dangers as they pursue Sephiroth. The game combines classic JRPG storytelling with real-time action combat.',
    review: 'I don\'t even know why would I put this game in the list, its not even remotely my style but whatever.',
    tags: ['JRPG', 'Epic Story', 'PS5 Exclusive', '100h+']
  },
  {
    id: 'palworld',
    name: 'Palworld',
    genre: ['action', 'adventure'],
    platform: ['pc', 'xbox'],
    playstyle: ['singleplayer', 'multiplayer', 'coop'],
    length: ['endless'],
    difficulty: ['casual', 'normal'],
    rating: 4,
    ratingText: '4.0',
    icon: 'https://www.bob-le-developpeur.com/img/blog/microlearning-le-phenomene-palworld.png',
    color: 'linear-gradient(135deg, #0a2e00, #1a5c00)',
    genreLabel: 'Survival / Creature Collecting',
    platformLabel: 'PC / Xbox',
    description: 'Palworld is a multiplayer, open-world survival crafting game set in an archipelago where mysterious creatures called "Pals" can be caught and used for a variety of purposes: fighting, building, farming, and more. The game blends creature-collecting gameplay with survival mechanics, base building, and dark humor.',
    review: 'Palworld is rough around the edges but genuinely compelling. The survival loop is satisfying, the Pal designs are charming, and the base-building adds unexpected strategic depth. It\'s a game that shouldn\'t work as well as it does, blending genres that seem incompatible. The online experience with friends is particularly enjoyable. An addictive time sink that the internet correctly obsessed over, apparently you got palantir first when you searched for palworld, what a surprise.',
    tags: ['Early Access', 'Survival', 'Co-op', 'Creature Collecting']
  },
  {
    id: 'stalker2',
    name: 'S.T.A.L.K.E.R. 2: Heart of Chornobyl',
    genre: ['action', 'horror', 'adventure'],
    platform: ['pc', 'xbox'],
    playstyle: ['singleplayer'],
    length: ['long'],
    difficulty: ['hard'],
    rating: 4,
    ratingText: '4.0',
    icon: 'https://cdn1.epicgames.com/offer/602a0ef0aceb46cca62445439661d712/EGS_STALKER2HeartofChornobyl_GSCGameWorld_S1_2560x1440-62f2f7def1bae0e3255e49fc7177adaf',
    color: 'linear-gradient(135deg, #1a1a00, #3d3d00)',
    genreLabel: 'FPS Survival',
    platformLabel: 'PC / Xbox',
    description: 'S.T.A.L.K.E.R. 2: Heart of Chornobyl is a first-person shooter set in the exclusion zone around the Chornobyl Nuclear Power Plant. The Zone is a place of anomalies, mutants, and deadly artifacts. Players explore this open world, unravel a deeply personal story, and experience an unparalleled atmosphere of post-apocalyptic Eastern European dread.',
    review: 'I really want to play, but my budget just got cut so theres that.',
    tags: ['Atmospheric', 'Immersive', 'Post-Apocalyptic', 'Open World', '50h+']
  },
  {
    id: 'metaphor',
    name: 'Metaphor: ReFantazio',
    genre: ['rpg', 'adventure'],
    platform: ['pc', 'ps5', 'xbox'],
    playstyle: ['singleplayer'],
    length: ['long'],
    difficulty: ['normal', 'hard'],
    rating: 5,
    ratingText: '4.5',
    icon: 'https://gaming-cdn.com/images/products/14352/orig/metaphor-refantazio-pc-game-steam-europe-cover.jpg?v=1728921586',
    color: 'linear-gradient(135deg, #2e002e, #5c005c)',
    genreLabel: 'Fantasy JRPG',
    platformLabel: 'PC / PS5 / Xbox',
    description: 'Metaphor: ReFantazio is a new JRPG from Atlus set in a medieval fantasy world following a royal competition to determine the next king. Players control a young man from a persecuted race on a quest to undo a curse. The game features the studio\'s signature social systems, time management mechanics, and spectacular visual style.',
    review: 'Atlus has created something extraordinary. Metaphor wears its political ambitions proudly, examining questions of prejudice, leadership, and hope through a fantasy lens without becoming preachy. The combat system is inventive, combining Persona\'s social elements with action-RPG surface encounters. The visual direction is jaw-dropping. One of the finest JRPGs ever made, whats the hell is this game even about.',
    tags: ['Political Themes', 'Turn-Based', 'Stylish', 'Story-Rich', '80h+']
  },
  {
    id: 'Wingman',
    name: 'Project Wingman',
    genre: ['action', 'flight', 'Absolute cinema'],
    platform: ['pc', 'xbox', 'ps5'],
    playstyle: ['singleplayer'],
    length: ['medium'],
    difficulty: ['normal', 'hard'],
    rating: 5,
    ratingText: '5.0',
    icon: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/895870/header.jpg?t=1625008344',
    color: 'linear-gradient(135deg, #1a1a2e, #3d3d69)',
    genreLabel: 'Flight Arcade',
    platformLabel: 'PC / Xbox / PS5',
    description: 'Project Wingman is a flight action game set in an alternate Earth a cabal of mencenary has been hired to fight in a country that want to regain its independence.',
    review: 'I have personally played this game for more than 50 hours, and I can absolutely say it is one of the best games I have ever played, barring the orange spot that you will gotten in your eye after you complete the game, you will absolutely be captivated by the gameplay and the story, no I am not exaggerating.',
    tags: ['Flight', 'Arcade', 'Multiplayer', 'Story-Driven', '20-40h', 'Absolute cinema']
  }
];

// =============================================
// GAME FINDER SUBMIT
// =============================================
function submitFinder() {
  const activePills = document.querySelectorAll('.filter-pills .pill.active');
  if (activePills.length === 0) {
    shakeButton();
    return;
  }

  const selected = {};
  document.querySelectorAll('.finder-group').forEach(group => {
    const groupEl = group.querySelector('.filter-pills');
    if (!groupEl) return;
    const groupName = groupEl.dataset.group;
    const groupActive = group.querySelectorAll('.pill.active');
    if (groupActive.length > 0) {
      selected[groupName] = Array.from(groupActive).map(p => p.dataset.value);
    }
  });

  const results = GAMES.filter(game => {
    let score = 0;
    let checks = 0;
    if (selected.genre)     { checks++; if (selected.genre.some(g => game.genre.includes(g))) score++; }
    if (selected.platform)  { checks++; if (selected.platform.some(p => game.platform.includes(p))) score++; }
    if (selected.playstyle) { checks++; if (selected.playstyle.some(s => game.playstyle.includes(s))) score++; }
    if (selected.length)    { checks++; if (selected.length.some(l => game.length.includes(l))) score++; }
    if (selected.difficulty){ checks++; if (selected.difficulty.some(d => game.difficulty.includes(d))) score++; }
    return checks === 0 || score / checks >= 0.4;
  });

  displayResults(results);
}

function shakeButton() {
  const btn = document.getElementById('finderSubmit');
  btn.style.animation = 'none';
  btn.offsetHeight;
  btn.style.animation = 'shake 0.4s ease';
  setTimeout(() => btn.style.animation = '', 400);
}

// Add shake to CSS dynamically
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%,100%{transform:translateX(0)}
  25%{transform:translateX(-8px)}
  75%{transform:translateX(8px)}
}`;
document.head.appendChild(shakeStyle);

function displayResults(results) {
  const container = document.getElementById('finderResults');
  const grid = document.getElementById('resultsGrid');
  const countEl = document.getElementById('resultsCount');

  container.classList.remove('hidden');
  countEl.textContent = `${results.length} GAME${results.length !== 1 ? 'S' : ''} FOUND`;

  grid.innerHTML = '';

  if (results.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;">
      <div style="font-size:2rem;margin-bottom:12px;">🎮</div>
      <p style="font-family:var(--font-display);letter-spacing:3px;color:var(--text-secondary);">NO EXACT MATCHES FOUND</p>
      <p style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-muted);margin-top:8px;">Try selecting fewer filters</p>
    </div>`;
  } else {
    results.forEach((game, i) => {
      const card = document.createElement('div');
      card.className = 'result-card';
      card.style.animationDelay = `${i * 0.07}s`;
      card.innerHTML = `
        <div class="result-card-img" style="background:${game.color};">
          ${/^https?:\/\//.test(game.icon) ? `<img src="${game.icon}" alt="${game.name}" />` : game.icon}
        </div>
        <div class="result-card-body">
          <div class="result-card-genre">${game.genreLabel}</div>
          <div class="result-card-name">${game.name.toUpperCase()}</div>
          <div>${renderStars(game.rating)}</div>
          <div class="result-card-match">${renderMatchTags(game)}</div>
        </div>`;
      card.addEventListener('click', () => openGameModal(game.id));
      grid.appendChild(card);
    });
  }

  setTimeout(() => container.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
}

function renderStars(n) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= n) html += '<i class="fas fa-star result-card-stars" style="color:#ffd700;font-size:.75rem;margin-right:2px;"></i>';
    else if (i - 0.5 <= n) html += '<i class="fas fa-star-half-alt result-card-stars" style="color:#ffd700;font-size:.75rem;margin-right:2px;"></i>';
    else html += '<i class="far fa-star result-card-stars" style="color:#444;font-size:.75rem;margin-right:2px;"></i>';
  }
  return `<div>${html}</div>`;
}

function renderMatchTags(game) {
  const labels = game.tags.slice(0, 2).map(t => `<span style="background:rgba(168,85,247,0.12);border:1px solid rgba(168,85,247,0.25);color:#a855f7;font-family:var(--font-mono);font-size:.6rem;padding:3px 8px;border-radius:2px;margin-right:6px;">${t}</span>`).join('');
  return labels;
}

// =============================================
// GAME MODAL
// =============================================
function openGameModal(id) {
  const game = GAMES.find(g => g.id === id);
  if (!game) return;

  const modal = document.getElementById('gameModal');
  const content = document.getElementById('modalContent');

  let starsHTML = '';
  const full = Math.floor(game.rating);
  const half = game.rating % 1 >= 0.5;
  for (let i = 1; i <= 5; i++) {
    if (i <= full) starsHTML += '<i class="fas fa-star"></i>';
    else if (i === full + 1 && half) starsHTML += '<i class="fas fa-star-half-alt"></i>';
    else starsHTML += '<i class="far fa-star"></i>';
  }

  const tagsHTML = game.tags.map(t => `<span class="tag">${t}</span>`).join('');

  content.innerHTML = `
    <div class="modal-hero">
      <div class="modal-hero-icon">
        <img src="${game.icon}" alt="${game.name}" style="width:100%; height:100%; object-fit:cover;">
      </div>
    </div>
    <div class="modal-body">
      <div class="modal-genre-badge">${game.genreLabel}</div>
      <h2 class="modal-title">${game.name.toUpperCase()}</h2>
      <div class="modal-meta">
        <span class="modal-platform"><i class="fas fa-desktop" style="margin-right:6px;color:var(--accent);"></i>${game.platformLabel}</span>
        <div class="modal-stars">
          ${starsHTML}
          <span class="modal-star-label">${game.ratingText} / 5.0</span>
        </div>
      </div>
      <div class="modal-divider"></div>
      <div class="modal-section-title">ABOUT THE GAME</div>
      <p class="modal-description">${game.description}</p>
      <div class="modal-section-title">CRITIC REVIEW</div>
      <blockquote class="modal-review-text">${game.review}</blockquote>
      <div class="modal-tags-row">${tagsHTML}</div>
    </div>`;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('gameModal').classList.add('hidden');
  document.body.style.overflow = '';
}

function closeModalOnOverlay(e) {
  if (e.target === document.getElementById('gameModal')) closeModal();
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// =============================================
// INTERSECTION OBSERVER — scroll animations
// =============================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.featured-card, .review-card, .side-pick, .finder-group').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// =============================================
// NEWSLETTER
// =============================================
document.querySelector('.newsletter-form button')?.addEventListener('click', () => {
  const input = document.querySelector('.newsletter-input');
  if (!input.value || !input.value.includes('@')) {
    input.style.borderColor = '#ff0080';
    setTimeout(() => input.style.borderColor = '', 1500);
    return;
  }
  const form = document.querySelector('.newsletter-form');
  form.innerHTML = `<p style="font-family:var(--font-display);letter-spacing:3px;color:var(--accent);font-size:.9rem;width:100%;text-align:center;padding:14px;">✓ YOU'RE IN! WELCOME TO THE CHATTERBOX.</p>`;
});
