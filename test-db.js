require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');

const testDatabase = async () => {
    try {
        console.log("⏳ Attempting to connect to MongoDB Atlas...");
        
        // 1. Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ Successfully Connected to MongoDB Atlas!");

        // 2. Try to insert a test document
        console.log("⏳ Creating a test category...");
        const randomName = "Test Category " + Math.floor(Math.random() * 1000);
        const testCategory = new Category({ name: randomName });
        await testCategory.save();
        console.log(`✅ Successfully saved category: "${randomName}" to the database!`);

        // 3. Try to read from the database
        const count = await Category.countDocuments();
        console.log(`✅ Database currently has ${count} categories.`);

        console.log("🎉 DATABASE IS FULLY WORKING! 🎉");
        process.exit(0);
    } catch (error) {
        console.error("❌ Database Connection Error:", error.message);
        process.exit(1);
    }
};

testDatabase();
