import mongoose from 'mongoose';

const ArticleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    category: { type: String, required: true, trim: true, lowercase: true },
    excerpt: { type: String, required: true, trim: true },
    body: { type: String, required: true },
    featuredImage: { type: String, default: '' },
    videoUrl: { type: String, default: '' },
    imageCaption: { type: String, default: '' },
    author: { type: String, default: 'Tribune Desk' },
    district: { type: String, default: 'Chattogram' },
    featured: { type: Boolean, default: false },
    lead: { type: Boolean, default: false },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    views: { type: Number, default: 0 },
    isSample: { type: Boolean, default: false },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const CategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    description: { type: String, default: '' },
    showInNav: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const SettingSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'site' },
    siteName: { type: String, default: 'Jahedul Islam Hridoy' },
    tagline: { type: String, default: 'Official Website · জাহিদুল ইসলাম হৃদয়' },
    domain: { type: String, default: 'jahedulislamhridoy.com' },
    address: {
      type: String,
      default: 'Agrabad Commercial Area, Chattogram 4100, Bangladesh',
    },
    phone: { type: String, default: '' },
    email: { type: String, default: 'contact@jahedulislamhridoy.com' },
    editorName: { type: String, default: 'Jahedul Islam Hridoy' },
    facebookUrl: { type: String, default: 'https://www.facebook.com/h4idoy' },
    whatsappUrl: { type: String, default: '' },
    telegramUrl: { type: String, default: '' },
    twitterUrl: { type: String, default: 'https://x.com' },
    youtubeUrl: { type: String, default: 'https://youtube.com' },
    instagramUrl: { type: String, default: 'https://instagram.com' },
    footerText: {
      type: String,
      default:
        'Jahedul Islam Hridoy Tribune is an independent English-language news portal covering the Port City, the Chittagong Hill Tracts, coastal Bangladesh, national affairs, maritime trade, and global news.',
    },
    themePreset: { type: String, default: 'jannah-classic' },
    accentColor: { type: String, default: '#E11D2E' },
    darkModeDefault: { type: String, default: 'light' },
    heroStyle: { type: String, default: 'jannah-mosaic' },
    cardStyle: { type: String, default: 'elevated' },
    showTicker: { type: Boolean, default: true },
    showPortWidget: { type: Boolean, default: true },
    showSampleBadge: { type: Boolean, default: false },
    watermarkUrl: { type: String, default: '/watermark.jpg' },
    watermarkMode: { type: String, default: 'background' },
    watermarkOpacity: { type: Number, default: 0.11 },
    founderName: { type: String, default: 'Jahedul Islam Hridoy' },
    founderRole: { type: String, default: 'Founder & Chief Editor' },
    founderLocation: { type: String, default: '' },
    founderAvatar: { type: String, default: '' },
    founderBio: {
      type: String,
      default:
        'Jahedul Islam Hridoy is the Founder and Chief Editor of Jahedul Islam Hridoy Tribune, an independent digital news portal dedicated to accurate, timely, and public-interest journalism from Chattogram, Bangladesh and beyond.',
    },
  },
  { timestamps: true }
);

const MediaSchema = new mongoose.Schema(
  {
    filename: { type: String, default: 'upload.jpg' },
    mime: { type: String, required: true, default: 'image/jpeg' },
    data: { type: Buffer, required: true },
  },
  { timestamps: true }
);

const PortfolioProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, default: 'Web & Tools', trim: true },
    description: { type: String, default: '', trim: true },
    screenshotUrl: { type: String, default: '', trim: true },
    liveUrl: { type: String, default: '', trim: true },
    githubUrl: { type: String, default: '', trim: true },
    techStack: { type: String, default: '', trim: true },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const ContactMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    contactHandle: { type: String, default: '', trim: true },
    serviceType: { type: String, default: 'General Inquiry', trim: true },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    status: { type: String, enum: ['new', 'read', 'resolved'], default: 'new' },
  },
  { timestamps: true }
);

ArticleSchema.index({ status: 1, publishedAt: -1 });
ArticleSchema.index({ status: 1, category: 1, publishedAt: -1 });
ArticleSchema.index({ status: 1, views: -1, publishedAt: -1 });
CategorySchema.index({ order: 1, name: 1 });
PortfolioProjectSchema.index({ order: 1, createdAt: -1 });

export const Article = mongoose.models.Article || mongoose.model('Article', ArticleSchema);
export const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema);
export const Setting = mongoose.models.Setting || mongoose.model('Setting', SettingSchema);
export const Media = mongoose.models.Media || mongoose.model('Media', MediaSchema);
export const PortfolioProject =
  mongoose.models.PortfolioProject || mongoose.model('PortfolioProject', PortfolioProjectSchema);
export const ContactMessage =
  mongoose.models.ContactMessage || mongoose.model('ContactMessage', ContactMessageSchema);
