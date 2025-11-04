const mongoose = require('mongoose');
const Anime = require('../models/Anime');

function buildIdentifierFilter(identifier) {
  const filters = [{ slug: identifier }];
  if (mongoose.Types.ObjectId.isValid(identifier)) {
    filters.push({ _id: identifier });
  }
  return { $or: filters };
}

async function findAnimeByIdentifier(identifier) {
  return Anime.findOne(buildIdentifierFilter(identifier)).populate(
    'publishedBy',
    'displayName avatarUrl bio'
  );
}

module.exports = {
  findAnimeByIdentifier,
};
