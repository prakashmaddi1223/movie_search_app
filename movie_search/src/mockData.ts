// src/mockData.ts
import type { Movie } from "./components/MovieCard";
import type { MovieDetails } from "./components/MovieModal";

export interface Genre {
  id: number;
  name: string;
}

// ⭐ ALL GENRES INCLUDED IN THESE MOVIES
export const MOCK_GENRES: Genre[] = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 878, name: "Science Fiction" },
  { id: 18, name: "Drama" },
  { id: 35, name: "Comedy" },
  { id: 10749, name: "Romance" },
  { id: 80, name: "Crime" },
  { id: 53, name: "Thriller" },
  { id: 14, name: "Fantasy" },
  { id: 16, name: "Animation" },
  { id: 10751, name: "Family" }
];

// Helper function to get genre names from IDs
export const getGenreNames = (genreIds?: number[]): string[] => {
  if (!genreIds) return [];
  return genreIds
    .map(id => MOCK_GENRES.find(g => g.id === id)?.name)
    .filter((name): name is string => name !== undefined);
};

// Helper function to convert Movie to MovieDetails
export const getMovieDetails = (movie: Movie): MovieDetails => {
  return {
    ...movie,
    genres: getGenreNames(movie.genreIds),
    runtime: Math.floor(Math.random() * 60) + 90, // Random runtime between 90-150 min
    homepage: null,
    tagline: `An epic ${getGenreNames(movie.genreIds)[0]?.toLowerCase() || 'movie'} experience`,
    status: "Released",
    originalTitle: movie.title,
    originalLanguage: movie.id >= 301 && movie.id <= 315 ? "te" : "en",
    budget: 0,
    revenue: 0,
    spokenLanguages: movie.id >= 301 && movie.id <= 315 ? ["Telugu", "English"] : ["English"],
    cast: [
      { id: 1, name: "Lead Actor", character: "Main Character", profilePath: null },
      { id: 2, name: "Supporting Actor", character: "Supporting Role", profilePath: null },
      { id: 3, name: "Character Actor", character: "Villain", profilePath: null },
    ]
  };
};

export const MOCK_POPULAR_MOVIES: Movie[] = [

  {
    id: 301,
    title: "Salaar: Part 1 – Ceasefire",
    overview: "A gang leader fulfils a promise to protect his friend’s people.",
    posterPath: "https://imgs.search.brave.com/bgnG2EnxGkkIi37_PM8dbEJUfhR8_vLM48oWYRA8wm4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9paDEu/cmVkYnViYmxlLm5l/dC9pbWFnZS40NzUz/MTgwOTEwLjk3NTYv/ZnBvc3RlcixzbWFs/bCx3YWxsX3RleHR1/cmUsc3F1YXJlX3By/b2R1Y3QsNjAweDYw/MC5qcGc",
    releaseDate: "2023-12-22",
    voteAverage: 7.8,
    voteCount: 15000,
    genreIds: [28, 80]
  },
  {
    id: 302,
    title: "Guntur Kaaram",
    overview: "A fiery man with a troubled past resolves family conflicts.",
    posterPath: "https://imgs.search.brave.com/BvAp2U6tifCADAMM5haygHg29x0HaY3ncAgFCdJ2Zc8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL00v/TVY1Qk5ESmtaR1Jq/WkdJdE1XRTVPQzAw/TURnM0xXRXpaamt0/TkRZNFlXTTFOVFUy/TW1Jd1hrRXlYa0Zx/Y0djQC5qcGc",
    releaseDate: "2024-01-12",
    voteAverage: 6.5,
    voteCount: 3000,
    genreIds: [28, 18]
  },
  {
    id: 303,
    title: "Hanu-Man",
    overview: "A young man in a mythical village attains superpowers.",
    posterPath: "https://imgs.search.brave.com/WPw-npX5No5SP302zNTeGVKTPlgjjEwVaSNjYvWKq5o/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzc1LzJk/LzI5Lzc1MmQyOWU5/ZDljYjgzOWE4ZmM4/ZmI1YWNkMDY0YmFk/LmpwZw",
    releaseDate: "2024-01-12",
    voteAverage: 8.3,
    voteCount: 8000,
    genreIds: [28, 14]
  },
  {
    id: 304,
    title: "Saindhav",
    overview: "A father goes up against a criminal empire to save his daughter.",
    posterPath: "https://imgs.search.brave.com/NMvcX-RwOZFwyE_wnzLaD8OJupsGrPmFdfY1Xmfzxyg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/NC5ib2xseXdvb2Ro/dW5nYW1hLmluL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDIzLzEw/L1NhaW5kaGF2LTI1/NXgxOTEuanBn",
    releaseDate: "2024-01-13",
    voteAverage: 6.7,
    voteCount: 2500,
    genreIds: [28, 53]
  },
  {
    id: 305,
    title: "Eagle",
    overview: "A journalist uncovers the identity of a mysterious assassin.",
    posterPath: "https://imgs.search.brave.com/H7yypyFYHMv5-AH8UtT-g7RpNKuk2i4oLUHdvurdHkQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuZmlsbWliZWF0/LmNvbS9waC1iaWcv/MjAyNC8wMi9lYWds/ZV8xNzA3NDUyNDIx/MTEwLmpwZw",
    releaseDate: "2024-02-09",
    voteAverage: 7.0,
    voteCount: 2000,
    genreIds: [28, 53]
  },
  {
    id: 306,
    title: "Tillu Square",
    overview: "The hilarious misadventures of DJ Tillu continue.",
    posterPath: "https://imgs.search.brave.com/YXy7bYMSc5BhD4-E5IthRxagalINtxevKf3UwNYa3w4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cGlua3ZpbGxhLmNv/bS9waWNzLzI0NXgz/NTAvMjAzMjU3ODI3/MF90aWxsdS1zcXVh/cmUtbW92aWUtcmV2/aWV3XzIwMjQwMy5q/cGc",
    releaseDate: "2024-03-29",
    voteAverage: 7.4,
    voteCount: 3500,
    genreIds: [35, 18]
  },
  {
    id: 307,
    title: "Devara: Part 1",
    overview: "A dark, violent saga starring Jr NTR.",
    posterPath: "https://imgs.search.brave.com/7OYOgat23ohVqxnieao8uYzw_O8wj2QLbCHThj0nazY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/Y2luZW1hdGVyaWFs/LmNvbS9wLzI5N3gv/amlsdHF1NWIvZGV2/YXJhLXBhcnQtMS1p/bmRpYW4tbW92aWUt/cG9zdGVyLW1kLmpw/Zz92PTE3MDQxOTIz/MjU",
    releaseDate: "2024-10-10",
    voteAverage: 0,
    voteCount: 0,
    genreIds: [28, 18]
  },
  {
    id: 308,
    title: "Pushpa: The Rise",
    overview: "A labourer becomes a key player in red sandalwood smuggling.",
    posterPath: "https://imgs.search.brave.com/M88e_J04Zvp3hxHNF9IedgMZRW_pTwPzEoOuv3sf8sM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/Ym9sbHl3b29kbWRi/LmNvbS9tb3ZpZXMv/bGFyZ2V0aHVtYi8y/NTB4MzUwLzIwMjEv/cHVzaHBhL3B1c2hw/YS1wb3N0ZXItMy5q/cGc",
    releaseDate: "2021-12-17",
    voteAverage: 7.7,
    voteCount: 9000,
    genreIds: [28, 80, 53]
  },
  {
    id: 309,
    title: "RRR",
    overview: "Two revolutionaries fight against British rule.",
    posterPath: "https://imgs.search.brave.com/7_Zko8tG-YAjfA2m6bpt0uqzNvrtXkI3q-cI8ojd07g/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzYwL2Y2/LzQzLzYwZjY0Mzhk/MDdjNDE0ZjM2ZGIz/NDliYWRhYjJkYjli/LmpwZw",
    releaseDate: "2022-03-24",
    voteAverage: 8.7,
    voteCount: 16000,
    genreIds: [28, 12, 18]
  },
  {
    id: 310,
    title: "Baahubali: The Beginning",
    overview: "An orphaned man learns about his royal lineage.",
    posterPath: "https://imgs.search.brave.com/YyUXjNFgk5MXjJ2YStYP66crFDYQTF63N4oae8gEbTQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/Y2luZW1hdGVyaWFs/LmNvbS9wLzEzNngv/b2xva2g0MHUvYmFh/aHViYWxpLXRoZS1i/ZWdpbm5pbmctaW5k/aWFuLW1vdmllLXBv/c3Rlci1zbS5qcGc_/dj0xNDY2NTc2OTQ0",
    releaseDate: "2015-07-10",
    voteAverage: 8.0,
    voteCount: 12000,
    genreIds: [28, 12]
  },
  {
    id: 311,
    title: "Baahubali 2: The Conclusion",
    overview: "Mahendra Baahubali rises to reclaim his kingdom.",
    posterPath: "https://imgs.search.brave.com/g-SKLLXwjfaXs577O7h5YX13IeBNqinplDchyXTVIt4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/Y2luZW1hdGVyaWFs/LmNvbS9wLzEzNngv/amM3bmZrcjkvYmFh/aHViYWxpLXRoZS1j/b25jbHVzaW9uLWlu/ZGlhbi1tb3ZpZS1w/b3N0ZXItc20uanBn/P3Y9MTQ5MjUyODA1/OQ",
    releaseDate: "2017-04-28",
    voteAverage: 8.5,
    voteCount: 15000,
    genreIds: [28, 12]
  },
  {
    id: 312,
    title: "Ala Vaikunthapurramuloo",
    overview: "A man discovers he was switched at birth.",
    posterPath: "https://imgs.search.brave.com/voq4pIbXZuPYBUIFoYE4XwXSmyr_ek_0J7eDECwbk58/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/Z29sZHBvc3Rlci5j/b20vMjAyMC8wMS9h/bGEtdmFpa3VudGhh/cHVycmFtdWxvb19w/b3N0ZXJfZ29sZHBv/c3Rlcl9jb21fNS5q/cGc_eC1vc3MtcHJv/Y2Vzcz1pbWFnZS9y/ZXNpemUsbV9maWxs/LGhfMzM0LHdfMjM2/L3F1YWxpdHkscV84/MC9mb3JtYXQsd2Vi/cA",
    releaseDate: "2020-01-12",
    voteAverage: 7.9,
    voteCount: 7000,
    genreIds: [35, 10749, 18]
  },
  {
    id: 313,
    title: "Arjun Reddy",
    overview: "A brilliant surgeon battles anger after heartbreak.",
    posterPath: "https://imgs.search.brave.com/V8Bb8Eapk-WdS8GBfIIhDvxHvXFRt9lx5oLXf2nXERM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL00v/TVY1QlpURmxaVE5t/T1dVdE9EWTBaUzAw/WlRVd0xUaGxNekV0/TjJJd01tUm1aRFE1/TUdSbFhrRXlYa0Zx/Y0djQC5qcGc",
    releaseDate: "2017-08-25",
    voteAverage: 8.2,
    voteCount: 8000,
    genreIds: [18, 10749]
  },
  {
    id: 314,
    title: "KGF: Chapter 1",
    overview: "A man rises from poverty to become a feared don.",
    posterPath: "https://imgs.search.brave.com/gwjKS2aFyTEHfAmA2rz0gnSEmMAo5U3ci-GwpMrIg1w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2VlLzc3/LzQ1L2VlNzc0NTc2/ZTgzNzJkOTBmOTk4/YWRhMjZlNWVhOGUz/LmpwZw",
    releaseDate: "2018-12-21",
    voteAverage: 8.3,
    voteCount: 14000,
    genreIds: [28, 80]
  },
  {
    id: 315,
    title: "KGF: Chapter 2",
    overview: "Rocky continues his battle for supremacy.",
    posterPath: "https://imgs.search.brave.com/kQwKxu0jxwF2M2xZHQNeA3MYA5r7AYUkfWRPvJjqaAg/rs:fit:500:0:1:0/g:ce/aHR0cDovL3d3dy5p/bXBhd2FyZHMuY29t/L2ludGwvaW5kaWEv/MjAyMi9wb3N0ZXJz/L2tnZl9jaGFwdGVy/X3R3b192ZXI0X3hs/Zy5qcGc",
    releaseDate: "2022-04-14",
    voteAverage: 8.4,
    voteCount: 20000,
    genreIds: [28, 80]
  },

  // --------------------------------------------------------
  // ⭐⭐⭐ ENGLISH MOVIES (15) ⭐⭐⭐
  // --------------------------------------------------------

  {
    id: 401,
    title: "Dune: Part Two",
    overview: "Paul Atreides and the Fremen rise against the empire.",
    posterPath: "https://imgs.search.brave.com/f25XfAW7XQH08YpGkkNzUcTBPdUF_vFpRNiuYLenqqI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9maWxt/YXJ0Z2FsbGVyeS5j/b20vY2RuL3Nob3Av/ZmlsZXMvRHVuZS1Q/YXJ0LVR3by1WaW50/YWdlLU1vdmllLVBv/c3Rlci1PcmlnaW5h/bC5qcGc_dj0xNzM4/OTEzNjQzJndpZHRo/PTEyMDA",
    releaseDate: "2024-03-01",
    voteAverage: 8.8,
    voteCount: 12000,
    genreIds: [12, 878]
  },
  {
    id: 402,
    title: "Godzilla x Kong: The New Empire",
    overview: "The Titans face their biggest threat yet.",
    posterPath: "https://imgs.search.brave.com/QOeZbDS8WbMSsw2PmwcdcmrHyiPDVznCa876KnuvdNw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMtbmEuc3NsLWlt/YWdlcy1hbWF6b24u/Y29tL2ltYWdlcy9J/LzYxZFo5bUNQNmxM/LmpwZw",
    releaseDate: "2024-04-12",
    voteAverage: 7.3,
    voteCount: 9000,
    genreIds: [28, 12, 878]
  },
  {
    id: 403,
    title: "Deadpool & Wolverine",
    overview: "Deadpool joins forces with Wolverine in a multiverse adventure.",
    posterPath: "https://imgs.search.brave.com/gPryrGlMXpSNbyaiTVEtGKgwZIvtybfXhK9zNDXl_cA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2ZhLzMz/L2JkL2ZhMzNiZDUy/MWIxMTg0MWVlY2Fi/OTU0MjRmYjJiZTE3/LmpwZw",
    releaseDate: "2024-07-26",
    voteAverage: 0,
    voteCount: 0,
    genreIds: [28, 35, 878]
  },
  {
    id: 404,
    title: "Joker: Folie à Deux",
    overview: "A psychological musical continuation of Arthur Fleck’s story.",
    posterPath: "https://imgs.search.brave.com/raVQgaUAm2UVSi3KNEV7McFPzyZVxmhQR_qVjGPqRJs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFMYnItUFFyV0wu/anBn",
    releaseDate: "2024-10-04",
    voteAverage: 0,
    voteCount: 0,
    genreIds: [18, 53]
  },
  {
    id: 405,
    title: "Inside Out 2",
    overview: "Riley faces new emotions as she enters teenage years.",
    posterPath: "https://imgs.search.brave.com/0w9sDPLTWYBsIS9RgZScFCrDrjGuKAjKO0fk8YYAu0M/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzNiL2Yy/L2YzLzNiZjJmMzFk/Y2JhZjBiNjU3Njk2/NGM2ZmExNTc0ZTlh/LmpwZw",
    releaseDate: "2024-06-14",
    voteAverage: 0,
    voteCount: 0,
    genreIds: [16, 35, 10751]
  },
  {
    id: 406,
    title: "Kingdom of the Planet of the Apes",
    overview: "A new civilization emerges after Caesar’s era.",
    posterPath: "https://image.tmdb.org/t/p/w500/gKkl37BQuKTanygYQG1pyYgLVgf.jpg",
    releaseDate: "2024-05-10",
    voteAverage: 7.7,
    voteCount: 7000,
    genreIds: [12, 878, 28]
  },
  {
    id: 407,
    title: "The Batman",
    overview: "Batman hunts the Riddler who targets Gotham’s corrupt elite.",
    posterPath: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    releaseDate: "2022-03-04",
    voteAverage: 7.9,
    voteCount: 10000,
    genreIds: [28, 80, 53]
  },
  {
    id: 408,
    title: "Oppenheimer",
    overview: "The story of J. Robert Oppenheimer and the atomic bomb.",
    posterPath: "https://imgs.search.brave.com/2U6OJ6hBe-2UnAAg1zWqqIJ7c1xkFRvR6DrEr7eGqkc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFFNlZCZjFlVkwu/anBn",
    releaseDate: "2023-07-21",
    voteAverage: 9.0,
    voteCount: 18000,
    genreIds: [18]
  },
  {
    id: 409,
    title: "Spider-Man: Across the Spider-Verse",
    overview: "Miles Morales encounters the Spider Society across dimensions.",
    posterPath: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    releaseDate: "2023-06-02",
    voteAverage: 8.6,
    voteCount: 15000,
    genreIds: [16, 12, 28]
  },
  {
    id: 410,
    title: "Avatar: The Way of Water",
    overview: "The Sully family fights to stay together on Pandora.",
    posterPath: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    releaseDate: "2022-12-16",
    voteAverage: 7.7,
    voteCount: 18000,
    genreIds: [12, 878]
  },
  {
    id: 411,
    title: "The Marvels",
    overview: "Captain Marvel teams up with Kamala and Monica.",
    posterPath: "https://imgs.search.brave.com/jQzqMQ8Vh_Yo9SmeZ3Pz5NsHiWJASZxOsITKuGaNyuQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2M4L2Qx/LzFlL2M4ZDExZWVk/NGIyMzBlMDM4ZTcz/ZjQyMWNmYTljMzkx/LmpwZw",
    releaseDate: "2023-11-10",
    voteAverage: 6.1,
    voteCount: 4000,
    genreIds: [28, 12, 878]
  },
  {
    id: 412,
    title: "Mission: Impossible – Dead Reckoning Part One",
    overview: "Ethan Hunt battles a rogue AI threatening global security.",
    posterPath: "https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg",
    releaseDate: "2023-07-12",
    voteAverage: 7.8,
    voteCount: 8000,
    genreIds: [28, 12, 53]
  },
  {
    id: 413,
    title: "The Flash",
    overview: "Flash alters timelines and faces unexpected consequences.",
    posterPath: "https://imgs.search.brave.com/XATFV1qj8OnK9rTE--BYyuLIZqh0zfx36gDerJ18QUY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzY5L2U5/LzYyLzY5ZTk2Mjkx/OWFiOGY5NmM2ZWI3/NmE1Yzc0ZjRiZTc2/LmpwZw",
    releaseDate: "2023-06-16",
    voteAverage: 6.9,
    voteCount: 6000,
    genreIds: [28, 12]
  },
  {
    id: 414,
    title: "The Matrix",
    overview: "A hacker discovers the shocking truth about reality.",
    posterPath: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    releaseDate: "1999-03-31",
    voteAverage: 8.7,
    voteCount: 19000,
    genreIds: [28, 878]
  },
  {
    id: 415,
    title: "Avengers: Endgame",
    overview: "The Avengers assemble for one final battle against Thanos.",
    posterPath: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    releaseDate: "2019-04-26",
    voteAverage: 8.4,
    voteCount: 22000,
    genreIds: [28, 12, 878]
  }
];
