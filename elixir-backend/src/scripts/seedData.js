const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('../models/User');
const Course = require('../models/Course');

const seedData = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log('✅ Connected to MongoDB');

        // Clear existing data
        await User.deleteMany({});
        await Course.deleteMany({});

        console.log('🗑️  Cleared existing data');

        // Create admin user
        const adminUser = await User.create({
            name: 'Admin User',
            email: 'admin@elixir.com',
            password: 'admin123',
            role: 'super_admin',
            permissions: {
                canManageUsers: true,
                canManageInquiries: true,
                canManageCourses: true,
                canManageFaculty: true,
                canViewAnalytics: true
            }
        });

        console.log('👤 Created admin user');

        // Create sample courses
        const courses = [
            // Institute Courses
            {
                name: 'JEE Main + Advanced',
                brand: 'institute',
                category: 'jee',
                description: 'Comprehensive preparation for IIT-JEE with expert faculty and proven methodology',
                duration: { value: 2, unit: 'years' },
                features: [
                    'Live Interactive Classes',
                    'Regular Mock Tests',
                    'Doubt Clearing Sessions',
                    'Study Material & Books',
                    'Performance Analysis',
                    'Counseling Support'
                ],
                fee: {
                    amount: 120000,
                    currency: 'INR',
                    paymentOptions: {
                        oneTime: { amount: 120000, discount: 5 },
                        quarterly: { amount: 32000, installments: 4 },
                        monthly: { amount: 11000, installments: 12 }
                    }
                },
                scholarship: {
                    available: true,
                    upTo: 50,
                    eligibility: 'Based on entrance test performance'
                },
                badge: 'POPULAR',
                isActive: true,
                order: 1
            },
            {
                name: 'NEET Medical Entrance',
                brand: 'institute',
                category: 'neet',
                description: 'Complete medical entrance preparation with focus on NEET syllabus',
                duration: { value: 2, unit: 'years' },
                features: [
                    'Biology Specialized Faculty',
                    'Medical Mock Tests',
                    'Previous Year Papers',
                    'NCERT Focus',
                    'Counseling Support',
                    'College Guidance'
                ],
                fee: {
                    amount: 100000,
                    currency: 'INR',
                    paymentOptions: {
                        oneTime: { amount: 100000, discount: 5 },
                        quarterly: { amount: 27000, installments: 4 },
                        monthly: { amount: 9500, installments: 12 }
                    }
                },
                scholarship: {
                    available: true,
                    upTo: 40,
                    eligibility: 'Based on entrance test performance'
                },
                isActive: true,
                order: 2
            },
            {
                name: 'Foundation Course',
                brand: 'institute',
                category: 'foundation',
                description: 'Strong foundation building for Class 8-10 students',
                duration: { value: 1, unit: 'years' },
                features: [
                    'Concept Building',
                    'Regular Tests',
                    'Parent Meetings',
                    'Career Guidance',
                    'Study Material',
                    'Olympiad Preparation'
                ],
                fee: {
                    amount: 60000,
                    currency: 'INR',
                    paymentOptions: {
                        oneTime: { amount: 60000, discount: 5 },
                        quarterly: { amount: 16000, installments: 4 },
                        monthly: { amount: 5500, installments: 12 }
                    }
                },
                scholarship: {
                    available: true,
                    upTo: 30,
                    eligibility: 'Based on academic performance'
                },
                isActive: true,
                order: 3
            },
            // School Programs
            {
                name: 'CBSE Program',
                brand: 'school',
                category: 'cbse',
                description: 'Comprehensive CBSE curriculum with modern teaching methodologies',
                duration: { value: 12, unit: 'years' },
                features: [
                    'NCERT Curriculum',
                    'Board Exam Preparation',
                    'Co-curricular Activities',
                    'Career Counseling',
                    'Sports & Arts',
                    'Digital Learning'
                ],
                fee: {
                    amount: 150000,
                    currency: 'INR',
                    paymentOptions: {
                        oneTime: { amount: 150000, discount: 3 },
                        quarterly: { amount: 40000, installments: 4 },
                        monthly: { amount: 13500, installments: 12 }
                    }
                },
                scholarship: {
                    available: true,
                    upTo: 25,
                    eligibility: 'Based on academic merit and need'
                },
                badge: 'POPULAR',
                isActive: true,
                order: 1
            },
            {
                name: 'International Baccalaureate (IB)',
                brand: 'school',
                category: 'ib',
                description: 'Globally recognized program preparing students for international universities',
                duration: { value: 2, unit: 'years' },
                features: [
                    'Global Recognition',
                    'Critical Thinking',
                    'Research Projects',
                    'University Preparation',
                    'International Faculty',
                    'Extended Essay'
                ],
                fee: {
                    amount: 300000,
                    currency: 'INR',
                    paymentOptions: {
                        oneTime: { amount: 300000, discount: 2 },
                        quarterly: { amount: 80000, installments: 4 },
                        monthly: { amount: 27000, installments: 12 }
                    }
                },
                scholarship: {
                    available: true,
                    upTo: 20,
                    eligibility: 'Based on academic excellence'
                },
                badge: 'PREMIUM',
                isActive: true,
                order: 2
            },
            {
                name: 'IGCSE Program',
                brand: 'school',
                category: 'igcse',
                description: 'Cambridge International curriculum with flexible subject choices',
                duration: { value: 2, unit: 'years' },
                features: [
                    'Cambridge Curriculum',
                    'Flexible Subjects',
                    'International Standards',
                    'University Pathways',
                    'Practical Learning',
                    'Global Assessment'
                ],
                fee: {
                    amount: 250000,
                    currency: 'INR',
                    paymentOptions: {
                        oneTime: { amount: 250000, discount: 3 },
                        quarterly: { amount: 67000, installments: 4 },
                        monthly: { amount: 22500, installments: 12 }
                    }
                },
                scholarship: {
                    available: true,
                    upTo: 15,
                    eligibility: 'Based on entrance assessment'
                },
                isActive: true,
                order: 3
            }
        ];

        await Course.insertMany(courses);
        console.log('📚 Created sample courses');

        console.log('\n🎉 Seed data created successfully!');
        console.log('\n📋 Login Credentials:');
        console.log('Email: admin@elixir.com');
        console.log('Password: admin123');

        process.exit(0);

    } catch (error) {
        console.error('❌ Error seeding data:', error);
        process.exit(1);
    }
};

// Run the seed function
seedData();