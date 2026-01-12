# Movie Searching App 

1. A full-featured movie searching application is built using **ReactJS** and the **OMDB API**.
2. This app helps users to search for movies, filter by types (movies,series,episodes), view detailed information, and manage their favorite movies.

## How to Use the App

1. Open the application to view the Home page to see some set of movies in grid view.
2. Use the **search bar** to search movies by title or keyword. (Eg-conjuring)
3. Select a movie type from the **filter dropdown** (Movie / Series / Episode).
4. Browse results in **grid view** and use **pagination** to load more movies by using **Prev** or **Next** buttons.
5. Click on any movie card to view **detailed information**.
6. Click the **heart icon ❤️** to add or remove movies from **Favorites**.
7. Open the **Favorites page** to view saved movies.
8. Favorites are stored using **localStorage** and persist after refresh.
9. If no results or errors occur, user-friendly messages are displayed.

## Tech Stack
- ReactJS
- React Router DOM
- Tailwind CSS
- JavaScript
- OMDB API

## Features
-  Search movies by title or keyword.
-  Display movies in a **grid view**.
-  Pagination for large search results.
-  Detailed movie view:
  - Poster
  - Title
  - Year
  - Genre
  - Plot
  - Cast
  - IMDb rating
-  Filter movies by type (**Movie / Series / Episode**)  
  *(Filter implemented using OMDB API parameters — no `array.filter()` used)*
-  Add / remove movies from **Favorites**
-  Favorites stored using **localStorage**
-  Error handling for:
  - Invalid search
  - No results found
  - API errors
-  Local fallback image for missing posters


