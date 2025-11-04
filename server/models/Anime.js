const mongoose = require('mongoose');

const episodeSchema = new mongoose.Schema(
  {
    number: {
      type: Number,
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    synopsis: {
      type: String,
      trim: true,
    },
    videoUrl: {
      type: String,
      required: true,
      trim: true,
    },
    durationMinutes: Number,
    releasedAt: Date,
  },
  { _id: false }
);

const seasonSchema = new mongoose.Schema(
  {
    number: {
      type: Number,
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    synopsis: {
      type: String,
      trim: true,
    },
    episodes: [episodeSchema],
    releasedAt: Date,
  },
  { _id: false }
);

const animeSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    synopsis: {
      type: String,
      trim: true,
    },
    coverImage: {
      type: String,
      trim: true,
    },
    genres: [String],
    status: {
      type: String,
      enum: ['ongoing', 'completed', 'hiatus'],
      default: 'ongoing',
    },
    publishedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    seasons: [seasonSchema],
  },
  {
    timestamps: true,
  }
);

animeSchema.index({ title: 'text', synopsis: 'text' });
animeSchema.index({ 'seasons.number': 1 });
animeSchema.index({ 'seasons.episodes.number': 1 });

module.exports = mongoose.model('Anime', animeSchema);
