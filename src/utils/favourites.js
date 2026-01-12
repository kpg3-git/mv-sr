const KEY = "favourite_movies";

export const getFavourites = () => {
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const saveFavourites = (movies) => {
  localStorage.setItem(KEY, JSON.stringify(movies));
};
