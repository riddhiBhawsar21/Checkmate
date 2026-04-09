import mongoose from "mongoose";
import dotenv from "dotenv";
import Class from "../Model/classModel.js";

dotenv.config();

const seedClasses = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Clear existing classes
    await Class.deleteMany({});
    console.log("Cleared existing classes");

    // Sample classes with subjects
    const sampleClasses = [
      {
        name: "Class 10",
        subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "English", "History", "Geography"]
      },
      {
        name: "Class 11",
        subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "English", "Economics", "Political Science"]
      },
      {
        name: "Class 12",
        subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "English", "Economics", "Business Studies"]
      },
      {
        name: "Class 9",
        subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "English", "History", "Geography"]
      },
      {
        name: "Class 8",
        subjects: ["Mathematics", "Science", "Social Studies", "English", "Computer Science", "Hindi"]
      }
    ];

    // Insert sample classes
    const createdClasses = await Class.insertMany(sampleClasses);
    console.log("Sample classes created:");
    createdClasses.forEach(cls => {
      console.log(`- ${cls.name} with ${cls.subjects.length} subjects`);
    });

    console.log("\nSeeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding classes:", error);
    process.exit(1);
  }
};

seedClasses();
