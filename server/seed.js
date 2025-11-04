const { connectDatabase } = require('./config/database');
const Anime = require('./models/Anime');
const User = require('./models/User');

const seedData = [
  {
    slug: 'fullmetal-alchemist-brotherhood',
    title: 'Fullmetal Alchemist: Brotherhood',
    synopsis:
      "Les frères Elric utilisent l'alchimie pour rechercher la pierre philosophale et restaurer leurs corps.",
    coverImage:
      'https://images.example.com/animes/fullmetal-alchemist-brotherhood/cover.jpg',
    genres: ['Aventure', 'Action', 'Fantastique'],
    status: 'completed',
    seasons: [
      {
        number: 1,
        title: 'Conquête de la Pierre Philosophale',
        synopsis: "Les frères Elric se lancent dans une quête périlleuse pour réparer leurs erreurs.",
        releasedAt: new Date('2009-04-05'),
        episodes: [
          {
            number: 1,
            title: 'Le jour promis',
            synopsis:
              "Edward et Alphonse Elric utilisent l'alchimie pour enquêter sur un alchimiste rebelle.",
            videoUrl: 'https://videos.example.com/fullmetal-alchemist-brotherhood/s1e1.mp4',
            durationMinutes: 24,
            releasedAt: new Date('2009-04-05'),
          },
          {
            number: 2,
            title: 'Les liens familiaux',
            synopsis:
              "Un flashback révèle la tragédie qui a conduit les frères à l'alchimie interdite.",
            videoUrl: 'https://videos.example.com/fullmetal-alchemist-brotherhood/s1e2.mp4',
            durationMinutes: 24,
            releasedAt: new Date('2009-04-12'),
          },
        ],
      },
    ],
  },
  {
    slug: 'attack-on-titan',
    title: "L'Attaque des Titans",
    synopsis:
      "L'humanité lutte pour survivre derrière des murs gigantesques face aux Titans dévoreurs d'hommes.",
    coverImage: 'https://images.example.com/animes/attack-on-titan/cover.jpg',
    genres: ['Action', 'Drame', 'Fantastique'],
    status: 'ongoing',
    seasons: [
      {
        number: 1,
        title: 'Le Mur Maria',
        synopsis: "Eren et ses amis rejoignent l'armée pour combattre les Titans.",
        releasedAt: new Date('2013-04-07'),
        episodes: [
          {
            number: 1,
            title: 'À toi, dans 2000 ans',
            synopsis: "La paix est brisée lorsque le Titan colossal attaque le Mur Maria.",
            videoUrl: 'https://videos.example.com/attack-on-titan/s1e1.mp4',
            durationMinutes: 24,
            releasedAt: new Date('2013-04-07'),
          },
          {
            number: 2,
            title: 'Ce jour-là',
            synopsis: "Eren jure de détruire chaque Titan après la chute de sa ville natale.",
            videoUrl: 'https://videos.example.com/attack-on-titan/s1e2.mp4',
            durationMinutes: 24,
            releasedAt: new Date('2013-04-14'),
          },
        ],
      },
      {
        number: 2,
        title: "Le Bataillon d'exploration",
        synopsis:
          'La lutte se poursuit alors que les recrues affrontent de nouveaux mystères et dangers.',
        releasedAt: new Date('2017-04-01'),
        episodes: [
          {
            number: 1,
            title: 'Bêtes',
            synopsis: "Le Titan bestial apparaît tandis que le bataillon tente de défendre le Mur Rose.",
            videoUrl: 'https://videos.example.com/attack-on-titan/s2e1.mp4',
            durationMinutes: 24,
            releasedAt: new Date('2017-04-01'),
          },
        ],
      },
    ],
  },
];

async function ensurePublisher() {
  const [publisher] = await User.find({ displayName: 'Kana Publishing' }).limit(1);
  if (publisher) {
    return publisher;
  }

  return User.create({
    displayName: 'Kana Publishing',
    avatarUrl: 'https://images.example.com/publishers/kana.png',
    bio: "Studio indépendant spécialisé dans la diffusion d'anime francophones.",
  });
}

async function seed() {
  await connectDatabase({
    uri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017',
    dbName: process.env.MONGODB_DB || 'anime-library',
    logger: console,
  });

  const publisher = await ensurePublisher();

  for (const animeData of seedData) {
    const enriched = { ...animeData, publishedBy: publisher._id };

    await Anime.findOneAndUpdate(
      { slug: animeData.slug },
      enriched,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  }

  // eslint-disable-next-line no-console
  console.log(`Seeded ${seedData.length} animes avec l'éditeur ${publisher.displayName}.`);

  await Anime.syncIndexes();
  await User.syncIndexes();

  process.exit(0);
}

seed().catch((error) => {
  // eslint-disable-next-line no-console
  console.error('Failed to seed database', error);
  process.exit(1);
});
