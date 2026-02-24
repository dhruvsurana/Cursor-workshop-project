import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export interface IChat extends Document {
  // Session management
  sessionId: string;
  articleId: Types.ObjectId;

  // Message array
  messages: IChatMessage[];

  // Metadata
  articleTitle: string;

  // Timestamps (auto-generated)
  createdAt: Date;
  updatedAt: Date;
}

const ChatMessageSchema = new Schema(
  {
    id: {
      type: String,
      required: [true, 'Message ID is required'],
    },
    text: {
      type: String,
      required: [true, 'Message text is required'],
      trim: true,
    },
    isUser: {
      type: Boolean,
      required: [true, 'isUser flag is required'],
    },
    timestamp: {
      type: Date,
      required: [true, 'Timestamp is required'],
      default: Date.now,
    },
  },
  { _id: false }
);

const ChatSchema: Schema = new Schema(
  {
    // Session management
    sessionId: {
      type: String,
      required: [true, 'Session ID is required'],
      index: true,
      trim: true,
    },
    articleId: {
      type: Schema.Types.ObjectId,
      required: [true, 'Article ID is required'],
      ref: 'Article',
      index: true,
    },

    // Message array
    messages: {
      type: [ChatMessageSchema],
      default: [],
    },

    // Metadata
    articleTitle: {
      type: String,
      required: [true, 'Article title is required'],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index: sessionId + createdAt for efficient session retrieval
ChatSchema.index({ sessionId: 1, createdAt: -1 });

// Compound index: articleId + createdAt for article-based chat history
ChatSchema.index({ articleId: 1, createdAt: -1 });

// Index for finding recent chats
ChatSchema.index({ updatedAt: -1 });

export const Chat = mongoose.model<IChat>('Chat', ChatSchema);
