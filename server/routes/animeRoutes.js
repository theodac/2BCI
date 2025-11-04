const express = require('express');
const {
  getAnimeList,
  getAnimeDetails,
  getSeasons,
  getSeasonEpisodes,
  getEpisodeDetails,
} = require('../controllers/animeController');

const router = express.Router();

router.get('/', getAnimeList);
router.get('/:animeId', getAnimeDetails);
router.get('/:animeId/seasons', getSeasons);
router.get('/:animeId/seasons/:seasonNumber/episodes', getSeasonEpisodes);
router.get(
  '/:animeId/seasons/:seasonNumber/episodes/:episodeNumber',
  getEpisodeDetails
);

module.exports = router;
