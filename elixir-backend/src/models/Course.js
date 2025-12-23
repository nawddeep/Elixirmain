const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true, 
        trim: true 
    },
    slug: { 
        type: String, 
        required: true, 
        unique: true 
    },
    brand: { 
        type: String, 
        enum: ['institute', 'school'], 
        required: true 
    },
    category: {
        type: String,
        enum: ['jee', 'neet', 'foundation', 'cbse', 'ib', 'igcse'],
        required: true
    },
    description: { 
        type: String, 
        required: true 
    },
    duration: {
        value: { 
            type: Number, 
            required: true 
        },
        unit: { 
            type: String, 
            enum: ['months', 'years'], 
            required: true 
        }
    },
    features: [{ 
        type: String 
    }],
    fee: {
        amount: { 
            type: Number, 
            required: true 
        },
        currency: { 
            type: String, 
            default: 'INR' 
        },
        paymentOptions: {
            oneTime: { 
                amount: Number, 
                discount: Number 
            },
            quarterly: { 
                amount: Number, 
                installments: Number 
            },
            monthly: { 
                amount: Number, 
                installments: Number 
            }
        }
    },
    scholarship: {
        available: { 
            type: Boolean, 
            default: false 
        },
        upTo: { 
            type: Number, 
            default: 0 
        },
        eligibility: String
    },
    icon: String,
    badge: String, // e.g., "POPULAR", "NEW"
    isActive: { 
        type: Boolean, 
        default: true 
    },
    order: { 
        type: Number, 
        default: 0 
    }
}, { 
    timestamps: true 
});

// Generate slug from name before saving
courseSchema.pre('save', function(next) {
    if (this.isModified('name') || !this.slug) {
        this.slug = this.name
            .toLowerCase()
            .replace(/[^a-zA-Z0-9]/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '');
    }
    next();
});

// Also handle insertMany operations
courseSchema.pre('insertMany', function(next, docs) {
    if (Array.isArray(docs)) {
        docs.forEach(doc => {
            if (!doc.slug && doc.name) {
                doc.slug = doc.name
                    .toLowerCase()
                    .replace(/[^a-zA-Z0-9]/g, '-')
                    .replace(/-+/g, '-')
                    .replace(/^-|-$/g, '');
            }
        });
    }
    next();
});

courseSchema.index({ brand: 1, category: 1, isActive: 1 });
courseSchema.index({ slug: 1 });

module.exports = mongoose.model('Course', courseSchema);