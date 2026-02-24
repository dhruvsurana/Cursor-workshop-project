import mongoose, { Schema, Document } from 'mongoose';

// Category enum as specified
export enum ArticleCategory {
  AI = 'AI',
  TECHNOLOGY = 'Technology',
  STARTUPS = 'Startups',
  FUNDING = 'Funding',
  MACHINE_LEARNING = 'Machine Learning',
}

export interface IArticle extends Document {
  // Core fields
  title: string;
  coverImage: string;
  publisherName: string;
  publisherLogo: string;
  authorName: string;
  datePosted: Date;

  // AI-processed content
  quickSummary: string;
  detailedSummary: string;
  whyItMatters: string;

  // Metadata
  sourceUrl: string;
  originalContent: string;
  category: ArticleCategory;

  // Timestamps (auto-generated)
  createdAt: Date;
  updatedAt: Date;
}

const ArticleSchema: Schema = new Schema(
  {
    // Core fields - all required
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      index: true,
    },
    coverImage: {
      type: String,
      required: [true, 'Cover image is required'],
      validate: {
        validator: function (v: string) {
          return /^https?:\/\/.+\..+/.test(v);
        },
        message: 'Invalid URL format for cover image',
      },
    },
    publisherName: {
      type: String,
      required: [true, 'Publisher name is required'],
      trim: true,
    },
    publisherLogo: {
      type: String,
      required: [true, 'Publisher logo is required'],
      validate: {
        validator: function (v: string) {
          return /^https?:\/\/.+\..+/.test(v);
        },
        message: 'Invalid URL format for publisher logo',
      },
    },
    authorName: {
      type: String,
      required: [true, 'Author name is required'],
      trim: true,
    },
    datePosted: {
      type: Date,
      required: [true, 'Date posted is required'],
      index: true,
    },

    // AI-processed content
    quickSummary: {
      type: String,
      required: [true, 'Quick summary is required'],
      trim: true,
    },
    detailedSummary: {
      type: String,
      required: [true, 'Detailed summary is required'],
      trim: true,
    },
    whyItMatters: {
      type: String,
      required: [true, 'Why it matters is required'],
      trim: true,
    },

    // Metadata
    sourceUrl: {
      type: String,
      required: [true, 'Source URL is required'],
      unique: true,
      validate: {
        validator: function (v: string) {
          return /^https?:\/\/.+\..+/.test(v);
        },
        message: 'Invalid URL format for source URL',
      },
    },
    originalContent: {
      type: String,
      required: [true, 'Original content is required'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: Object.values(ArticleCategory),
        message: '{VALUE} is not a valid category',
      },
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for category + date (performance optimization)
ArticleSchema.index({ category: 1, datePosted: -1 });

// Compound index for category + createdAt
ArticleSchema.index({ category: 1, createdAt: -1 });

// Full-text search index
ArticleSchema.index({ title: 'text', quickSummary: 'text', detailedSummary: 'text' });

export const Article = mongoose.model<IArticle>('Article', ArticleSchema);
