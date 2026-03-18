
 const seriesList =[
  {
    title: "Breaking Bad",
    year: 2008,
    genre: "Crime",
    rating: 9.5,
    seasons: 5,
    duration: 47, 
    finished: true,
    actors: ["Bryan Cranston", "Aaron Paul"],
    country: "USA"
  },
  {
    title: "Слово пацана",
    year: 2023,
    genre: "Drama",
    rating: 8.3,
    seasons: 1,
    duration: 52, 
    finished: true,
    actors: ["Yankovskiy", "Leon"],
    country: "Russia"
  },
  {
    title: "The Sopranos",
    year: 1999,
    genre: "Crime",
    rating: 9.2,
    seasons: 6,
    duration: 55, 
    finished: true,
    actors: ["James ", "Lorraine "],
    country: "USA"
  },
  {
    title: "Chernobyl",
    year: 2019,
    genre: "History",
    rating: 9.4,
    seasons: 1,
    duration: 60, 
    finished: true,
    actors: ["Harris", "Stellan "],
    country: "USA/UK"
  },
  {
    title: "The Last of Us",
    year: 2023,
    genre: "Sci-Fi",
    rating: 8.8,
    seasons: 1,
    duration: 50, 
    finished: false,
    actors: ["Pedro Pascal", "Bella Ramsey"],
    country: "USA"
  },
  {
    title: "Better Call Saul",
    year: 2015,
    genre: "Crime",
    rating: 8.9,
    seasons: 3,
    duration: 46, 
    finished: true,
    actors: ["Odenkirk", " Seehorn"],
    country: "USA"
  }
]

seriesList.forEach(series => {
  console.log(`${series.title} — рейтинг ${series.rating}`);
});

const formattedList = seriesList.map(s => `${s.title} (${s.year}) — ${s.seasons} сезонов`);
console.log(formattedList);

const notFin = seriesList.filter(s => !s.finished);
console.log(notFin);


const long = seriesList.find(s => s.seasons > 5);
console.log(long);

console.log(seriesList.some(seriesList => seriesList.rating >9));

console.log(seriesList.every(seriesList => seriesList.year > 2000 ));

const sortSerial = seriesList.sort((a, b) => b.rating - a.rating)


console.log(sortSerial);
