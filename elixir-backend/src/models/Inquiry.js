const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true, 
        trim: true 
    },
    phone: {
        type: String,
        required: true,
        match: /^[0-9]{10}$/,
        validate: {
            validator: function(v) {
                return /^[6-9]\d{9}$/.test(v);
            },
            message: 'Invalid Indian phone number'
        }
    },
    email: {
        type: String,
        lowercase: true,
        match: /^\S+@\S+\.\S+$/
    },
    course: {
        type: String,
        required: true,
        enum: ['jee', 'neet', 'foundation', 'cbse', 'ib', 'igcse']
    },
    message: { 
        type: String, 
        maxlength: 500 
    },
    requestCallback: { 
        type: Boolean, 
        default: false 
    },
    callbackTime: {
        type: String,
        enum: ['morning', 'afternoon', 'evening', null]
    },
    status: {
        type: String,
        enum: ['new', 'contacted', 'interested', 'enrolled', 'not_interested', 'invalid'],
        default: 'new'
    },
    source: {
        type: String,
        enum: ['website', 'whatsapp', 'chat', 'newsletter', 'social', 'direct'],
        default: 'website'
    },
    utmParams: {
        source: String,
        medium: String,
        campaign: String
    },
    assignedTo: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User' 
    },
    notes: [{
        text: String,
        addedBy: { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'User' 
        },
        addedAt: { 
            type: Date, 
            default: Date.now 
        }
    }],
    followUpDate: Date,
    brand: { 
        type: String, 
        enum: ['institute', 'school'], 
        required: true 
    }
}, { 
    timestamps: true 
});

// Indexes for performance
inquirySchema.index({ phone: 1, email: 1 });
inquirySchema.index({ status: 1, createdAt: -1 });
inquirySchema.index({ brand: 1, course: 1 });
inquirySchema.index({ assignedTo: 1 });

// Virtual for inquiry age
inquirySchema.virtual('ageInDays').get(function() {
    return Math.floor((Date.now() - this.createdAt) / (1000 * 60 * 60 * 24));
});

module.exports = mongoose.model('Inquiry', inquirySchema);