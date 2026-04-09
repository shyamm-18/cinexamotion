const mongoose = require('mongoose');

const ContentSchema = new mongoose.Schema({
    hero: {
        title: String,
        subtitle: String
    },
    about: {
        description: String
    },
    services: [{
        title: String,
        icon: String
    }],
    portfolio: {
        beforeAfter: {
            before: String,
            after: String
        },
        clientProjects: [{
            title: String,
            video: String
        }],
        demoVideos: [String]
    },
    stats: [{
        target: mongoose.Schema.Types.Mixed,
        label: String,
        prefix: String,
        suffix: String,
        isText: Boolean
    }],
    pricing: [{
        plan: String,
        price: String,
        features: [String],
        popular: Boolean
    }],
    blog: [{
        title: String,
        icon: String,
        description: String,
        link: String
    }],
    testimonials: [{
        name: String,
        rating: Number,
        text: String
    }],
    contact: {
        location: String,
        phone: String,
        email: String,
        socials: {
            instagram: String,
            twitter: String,
            telegram: String,
            pinterest: String
        }
    }
}, { timestamps: true });

module.exports = mongoose.model('Content', ContentSchema);
