const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['room', 'house'], required: true },
    area: { type: Number },
    rentPrice: { type: Number, required: true },
    isAllInclusive: { type: Boolean, required: true },
    approximateBillsCost: { type: Number },
    hasResidenza: { type: Boolean, default: false },
    hasPrivateBathroom: { type: Boolean, required: true },
    city: { type: String, required: true, trim: true },
    neighborhood: { type: String },
    street: { type: String },
    location: {
      type: {
        type: String,
        enum: ['Point']
      },
      coordinates: [Number]
    },
    totalPeopleInHouse: { type: Number, required: true },
    peopleInRoom: { type: Number, required: true },
    availabilityDate: { type: Date, required: true },
    hasAgencyFee: { type: Boolean, default: false },
    depositAmount: { type: Number },
    description: { type: String, maxlength: 2000 },
    contactDetails: {
      phone: String,
      email: String,
      whatsapp: String,
      telegram: String,
      sms: String,
      other: String
    },
    images: [{ type: mongoose.Schema.Types.ObjectId, ref: 'File' }],
    status: {
      type: String,
      enum: ['active', 'expired', 'paused', 'deleted'],
      default: 'active'
    },
    expiresAt: { type: Date },
    liveDaysUsed: { type: Number, default: 0 },
    views: { type: Number, default: 0 }
  },
  { timestamps: true }
);

listingSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Listing', listingSchema);
