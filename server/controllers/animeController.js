const Anime = require('../models/Anime');
const { findAnimeByIdentifier } = require('../utils/animeLookup');

function formatPublisher(publisher) {
  if (!publisher) {
    return null;
  }
  return {
    id: publisher.id,
    displayName: publisher.displayName,
    avatarUrl: publisher.avatarUrl,
    bio: publisher.bio,
  };
}

function buildAnimeSummary(anime) {
  const seasons = Array.isArray(anime.seasons) ? anime.seasons : [];
  const { seasonsCount, episodesCount } = seasons.reduce(
    (acc, season) => {
      acc.seasonsCount += 1;
      acc.episodesCount += (season.episodes || []).length;
      return acc;
    },
    { seasonsCount: 0, episodesCount: 0 }
  );

  return {
    id: anime.id,
    slug: anime.slug,
    title: anime.title,
    synopsis: anime.synopsis,
    coverImage: anime.coverImage,
    genres: anime.genres,
    status: anime.status,
    seasonsCount,
    episodesCount,
    publishedBy: formatPublisher(anime.publishedBy),
  };
}

async function getAnimeList(req, res, next) {
  try {
    const { search } = req.query;
    const filter = {};

    if (search) {
      filter.$text = { $search: search };
    }

    const animes = await Anime.find(filter)
      .populate('publishedBy', 'displayName avatarUrl bio')
      .select('slug title synopsis coverImage genres status seasons publishedBy createdAt updatedAt')
      .sort({ title: 1 });

    res.json({
      data: animes.map((anime) => buildAnimeSummary(anime)),
    });
  } catch (error) {
    next(error);
  }
}

async function getAnimeDetails(req, res, next) {
  try {
    const anime = await findAnimeByIdentifier(req.params.animeId);

    if (!anime) {
      return res.status(404).json({ message: 'Anime not found' });
    }

    res.json({
      data: {
        id: anime.id,
        slug: anime.slug,
        title: anime.title,
        synopsis: anime.synopsis,
        coverImage: anime.coverImage,
        genres: anime.genres,
        status: anime.status,
        seasons: anime.seasons,
        publishedBy: formatPublisher(anime.publishedBy),
        createdAt: anime.createdAt,
        updatedAt: anime.updatedAt,
      },
    });
  } catch (error) {
    next(error);
  }
}

async function getSeasons(req, res, next) {
  try {
    const anime = await findAnimeByIdentifier(req.params.animeId);

    if (!anime) {
      return res.status(404).json({ message: 'Anime not found' });
    }

    res.json({
      data: (anime.seasons || []).map((season) => ({
        number: season.number,
        title: season.title,
        synopsis: season.synopsis,
        episodesCount: (season.episodes || []).length,
        releasedAt: season.releasedAt,
      })),
    });
  } catch (error) {
    next(error);
  }
}

function findSeason(anime, seasonNumber) {
  return (anime.seasons || []).find(
    (season) => season.number === Number(seasonNumber)
  );
}

function findEpisode(season, episodeNumber) {
  return (season.episodes || []).find(
    (episode) => episode.number === Number(episodeNumber)
  );
}

async function getSeasonEpisodes(req, res, next) {
  try {
    const anime = await findAnimeByIdentifier(req.params.animeId);

    if (!anime) {
      return res.status(404).json({ message: 'Anime not found' });
    }

    const season = findSeason(anime, req.params.seasonNumber);

    if (!season) {
      return res.status(404).json({ message: 'Season not found' });
    }

    const episodes = season.episodes || [];

    res.json({
      data: episodes.map((episode) => ({
        number: episode.number,
        title: episode.title,
        synopsis: episode.synopsis,
        videoUrl: episode.videoUrl,
        durationMinutes: episode.durationMinutes,
        releasedAt: episode.releasedAt,
      })),
    });
  } catch (error) {
    next(error);
  }
}

async function getEpisodeDetails(req, res, next) {
  try {
    const anime = await findAnimeByIdentifier(req.params.animeId);

    if (!anime) {
      return res.status(404).json({ message: 'Anime not found' });
    }

    const season = findSeason(anime, req.params.seasonNumber);

    if (!season) {
      return res.status(404).json({ message: 'Season not found' });
    }

    const episode = findEpisode(season, req.params.episodeNumber);

    if (!episode) {
      return res.status(404).json({ message: 'Episode not found' });
    }

    res.json({
      data: {
        number: episode.number,
        title: episode.title,
        synopsis: episode.synopsis,
        videoUrl: episode.videoUrl,
        durationMinutes: episode.durationMinutes,
        releasedAt: episode.releasedAt,
        season: {
          number: season.number,
          title: season.title,
        },
        anime: {
          id: anime.id,
          slug: anime.slug,
          title: anime.title,
        },
        publishedBy: formatPublisher(anime.publishedBy),
      },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAnimeList,
  getAnimeDetails,
  getSeasons,
  getSeasonEpisodes,
  getEpisodeDetails,
};
