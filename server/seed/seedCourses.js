const mongoose = require('mongoose');
const Course = require('../models/Course');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI);

const courses = [
  {
    name: "Handpicked YouTube Lectures",
    code: "YT101",
    description: "A curated set of YouTube video lectures.",
    instructor: "PrepBuddy",
    icon: "🎬",
    color: "#2563eb",
    duration: "5h",
    rating: 4.8,
    modules: [
      {
        name: "YouTube Videos",
        lessons: [
          {
            title: "Intro to DBMS",
            type: "video",
            videoUrl: "https://www.youtube.com/watch?v=video_id_1",
            duration: "30m"
          },
          {
            title: "Advanced SQL",
            type: "video",
            videoUrl: "https://www.youtube.com/watch?v=video_id_2",
            duration: "45m"
          }
        ]
      }
    ],
    resources: [],
    gameLevels: []
  }
];

Course.deleteMany().then(() => Course.insertMany(courses)).then(() => {
  console.log("Seeded courses!");
  mongoose.disconnect();
});
