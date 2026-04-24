const mongoose = require('mongoose');
const Question = require('./models/Question');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI);

const academicQuestions = [
    // --- SCIENCE (10 Questions) ---
    { genre: 'science', text: 'What is the chemical formula for Sea Salt?', options: ['NaCl', 'H2O', 'CO2', 'KCl'], correctAnswer: 0 },
    { genre: 'science', text: 'Which gas do underwater plants release?', options: ['Nitrogen', 'Oxygen', 'Hydrogen', 'Methane'], correctAnswer: 1 },
    { genre: 'science', text: 'What is the largest organ in the human body?', options: ['Liver', 'Heart', 'Skin', 'Lungs'], correctAnswer: 2 },
    { genre: 'science', text: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correctAnswer: 1 },
    { genre: 'science', text: 'What is the freezing point of water?', options: ['0°C', '10°C', '32°C', '100°C'], correctAnswer: 0 },
    { genre: 'science', text: 'Which part of the plant conducts photosynthesis?', options: ['Root', 'Stem', 'Flower', 'Leaf'], correctAnswer: 3 },
    { genre: 'science', text: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Body'], correctAnswer: 1 },
    { genre: 'science', text: 'How many bones are in the adult human body?', options: ['150', '206', '215', '300'], correctAnswer: 1 },
    { genre: 'science', text: 'What is the closest star to Earth?', options: ['Sirius', 'Alpha Centauri', 'The Sun', 'Proxima Centauri'], correctAnswer: 2 },
    { genre: 'science', text: 'Which metal is liquid at room temperature?', options: ['Gold', 'Silver', 'Mercury', 'Copper'], correctAnswer: 2 },

    // --- MATHEMATICS (10 Questions) ---
    { genre: 'mathematics', text: 'If a pearl diver finds 3 shells every minute, how many in 1 hour?', options: ['120', '150', '180', '200'], correctAnswer: 2 },
    { genre: 'mathematics', text: 'A submarine is at -200m and dives 300m deeper. Where is it?', options: ['-100m', '-500m', '100m', '500m'], correctAnswer: 1 },
    { genre: 'mathematics', text: 'What is the square root of 144?', options: ['10', '11', '12', '14'], correctAnswer: 2 },
    { genre: 'mathematics', text: 'What is 15% of 200?', options: ['20', '25', '30', '40'], correctAnswer: 2 },
    { genre: 'mathematics', text: 'How many sides does a heptagon have?', options: ['6', '7', '8', '9'], correctAnswer: 1 },
    { genre: 'mathematics', text: 'What is the value of Pi (to 2 decimal places)?', options: ['3.12', '3.14', '3.16', '3.18'], correctAnswer: 1 },
    { genre: 'mathematics', text: 'Solve: 5 + 5 × 5 - 5', options: ['45', '25', '20', '50'], correctAnswer: 1 },
    { genre: 'mathematics', text: 'What is the smallest prime number?', options: ['0', '1', '2', '3'], correctAnswer: 2 },
    { genre: 'mathematics', text: 'How many degrees are in a right angle?', options: ['45', '90', '180', '360'], correctAnswer: 1 },
    { genre: 'mathematics', text: 'Which is larger: 0.5 or 0.25?', options: ['0.5', '0.25', 'They are equal', 'None'], correctAnswer: 0 },

    // --- HISTORY (10 Questions) ---
    { genre: 'history', text: 'In which year did the Titanic sink?', options: ['1905', '1912', '1920', '1945'], correctAnswer: 1 },
    { genre: 'history', text: 'Which famous explorer reached India by sea in 1498?', options: ['Columbus', 'Magellan', 'Vasco da Gama', 'Cook'], correctAnswer: 2 },
    { genre: 'history', text: 'Who was the first President of the United States?', options: ['Jefferson', 'Lincoln', 'Washington', 'Adams'], correctAnswer: 2 },
    { genre: 'history', text: 'The Great Wall is located in which country?', options: ['Japan', 'China', 'India', 'Mongolia'], correctAnswer: 1 },
    { genre: 'history', text: 'World War II ended in which year?', options: ['1918', '1939', '1945', '1950'], correctAnswer: 2 },
    { genre: 'history', text: 'Who painted the Mona Lisa?', options: ['Van Gogh', 'Picasso', 'Da Vinci', 'Monet'], correctAnswer: 2 },
    { genre: 'history', text: 'Which empire built the Colosseum?', options: ['Greek', 'Roman', 'Egyptian', 'Persian'], correctAnswer: 1 },
    { genre: 'history', text: 'Who was known as the "Iron Man of India"?', options: ['Nehru', 'Gandhi', 'Sardar Patel', 'Bose'], correctAnswer: 2 },
    { genre: 'history', text: 'The French Revolution began in which year?', options: ['1776', '1789', '1804', '1815'], correctAnswer: 1 },
    { genre: 'history', text: 'Which ancient civilization built the Pyramids?', options: ['Mayans', 'Romans', 'Egyptians', 'Incas'], correctAnswer: 2 },

    // --- GEOGRAPHY (10 Questions) ---
    { genre: 'geography', text: 'Which is the deepest ocean on Earth?', options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], correctAnswer: 3 },
    { genre: 'geography', text: 'The Great Barrier Reef is off the coast of which country?', options: ['Brazil', 'Australia', 'Japan', 'India'], correctAnswer: 1 },
    { genre: 'geography', text: 'Which is the largest continent?', options: ['Africa', 'Europe', 'Asia', 'North America'], correctAnswer: 2 },
    { genre: 'geography', text: 'What is the capital of France?', options: ['Berlin', 'Madrid', 'Rome', 'Paris'], correctAnswer: 3 },
    { genre: 'geography', text: 'Which river is the longest in the world?', options: ['Amazon', 'Nile', 'Yangtze', 'Mississippi'], correctAnswer: 1 },
    { genre: 'geography', text: 'In which country is Mount Everest located?', options: ['India', 'Nepal', 'China', 'Bhutan'], correctAnswer: 1 },
    { genre: 'geography', text: 'Which is the smallest country in the world?', options: ['Monaco', 'Malta', 'Vatican City', 'San Marino'], correctAnswer: 2 },
    { genre: 'geography', text: 'Which desert is the largest in the world?', options: ['Gobi', 'Sahara', 'Sahara', 'Antarctic Desert'], correctAnswer: 3 },
    { genre: 'geography', text: 'How many countries are in the world (approx)?', options: ['150', '195', '220', '250'], correctAnswer: 1 },
    { genre: 'geography', text: 'Which imaginary line divides the Earth into North and South?', options: ['Prime Meridian', 'Equator', 'Tropic of Cancer', 'Arctic Circle'], correctAnswer: 1 }
];

async function seedDatabase() {
    await Question.deleteMany({}); // Clears old questions
    await Question.insertMany(academicQuestions);
    console.log("Database Re-Seeded: 40 Academic Quests loaded! 🌊📖");
    process.exit();
}

seedDatabase();