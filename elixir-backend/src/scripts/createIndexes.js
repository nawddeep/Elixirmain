const mongoose = require('mongoose');

/**
 * Create database indexes for optimal query performance
 */
const createIndexes = async () => {
  try {
    console.log('📊 Creating database indexes...');

    // Get collections
    const db = mongoose.connection.db;
    
    // Inquiries collection indexes
    const inquiriesCollection = db.collection('inquiries');
    
    // Single field indexes
    await inquiriesCollection.createIndex({ name: 1 });
    await inquiriesCollection.createIndex({ phone: 1 });
    await inquiriesCollection.createIndex({ email: 1 });
    await inquiriesCollection.createIndex({ brand: 1 });
    await inquiriesCollection.createIndex({ course: 1 });
    await inquiriesCollection.createIndex({ status: 1 });
    await inquiriesCollection.createIndex({ createdAt: -1 });
    await inquiriesCollection.createIndex({ updatedAt: -1 });
    await inquiriesCollection.createIndex({ deletedAt: 1 });

    // Compound indexes for common query patterns
    await inquiriesCollection.createIndex({ brand: 1, status: 1, createdAt: -1 });
    await inquiriesCollection.createIndex({ status: 1, createdAt: -1 });
    await inquiriesCollection.createIndex({ brand: 1, course: 1, status: 1 });
    await inquiriesCollection.createIndex({ deletedAt: 1, status: 1 });
    await inquiriesCollection.createIndex({ phone: 1, email: 1 }); // For duplicate detection

    // Text index for search functionality
    await inquiriesCollection.createIndex({
      name: 'text',
      phone: 'text',
      email: 'text',
      message: 'text'
    }, {
      name: 'inquiry_search_index',
      weights: {
        name: 10,
        phone: 8,
        email: 6,
        message: 1
      }
    });

    // Users collection indexes
    const usersCollection = db.collection('users');
    
    await usersCollection.createIndex({ email: 1 }, { unique: true });
    await usersCollection.createIndex({ role: 1 });
    await usersCollection.createIndex({ createdAt: -1 });
    await usersCollection.createIndex({ lastLogin: -1 });
    await usersCollection.createIndex({ isActive: 1 });

    // Courses collection indexes (if exists)
    try {
      const coursesCollection = db.collection('courses');
      await coursesCollection.createIndex({ brand: 1 });
      await coursesCollection.createIndex({ name: 1 });
      await coursesCollection.createIndex({ isActive: 1 });
      await coursesCollection.createIndex({ brand: 1, isActive: 1 });
    } catch (error) {
      // Courses collection might not exist yet
      console.log('ℹ️ Courses collection not found, skipping indexes');
    }

    // Sessions collection indexes (for express-session)
    try {
      const sessionsCollection = db.collection('sessions');
      await sessionsCollection.createIndex({ expires: 1 }, { expireAfterSeconds: 0 });
    } catch (error) {
      console.log('ℹ️ Sessions collection not found, skipping indexes');
    }

    // Audit logs collection indexes (if implemented)
    try {
      const auditLogsCollection = db.collection('auditlogs');
      await auditLogsCollection.createIndex({ userId: 1 });
      await auditLogsCollection.createIndex({ action: 1 });
      await auditLogsCollection.createIndex({ timestamp: -1 });
      await auditLogsCollection.createIndex({ userId: 1, timestamp: -1 });
      await auditLogsCollection.createIndex({ resourceType: 1, resourceId: 1 });
    } catch (error) {
      console.log('ℹ️ Audit logs collection not found, skipping indexes');
    }

    console.log('✅ Database indexes created successfully');

    // List all indexes for verification
    const collections = await db.listCollections().toArray();
    for (const collection of collections) {
      const indexes = await db.collection(collection.name).indexes();
      console.log(`📋 ${collection.name} indexes:`, indexes.map(idx => idx.name));
    }

  } catch (error) {
    console.error('❌ Error creating indexes:', error);
  }
};

// Export for use in server.js
module.exports = createIndexes;

// Run directly if called from command line
if (require.main === module) {
  const connectDB = async () => {
    try {
      await mongoose.connect(process.env.MONGODB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true
      });
      
      await createIndexes();
      
      await mongoose.connection.close();
      console.log('✅ Database connection closed');
      process.exit(0);
    } catch (error) {
      console.error('❌ Database connection error:', error);
      process.exit(1);
    }
  };

  connectDB();
}