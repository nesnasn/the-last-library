export function recommendBooks(profile, books) {
  return books
    .map((book) => {
      let score = 0;

      
      if (
        profile.shelves &&
        profile.shelves.some((genre) => book.genre.includes(genre))
      ) {
        score += 40;
      }

      
      if (
        profile.mood &&
        book.mood.includes(profile.mood)
      ) {
        score += 30;
      }

      
      if (profile.pace) {
        let bookPace;

        if (book.pages < 300) {
          bookPace = "Fast";
        } else if (book.pages <= 500) {
          bookPace = "Medium";
        } else {
          bookPace = "Slow";
        }

        if (bookPace === profile.pace) {
          score += 20;
        }
      }

      
      if (
        profile.favorites &&
        profile.favorites.includes(book.id)
      ) {
        score += 10;
      }

      return {
        ...book,
        score,
      };
    })
    .sort((a, b) => b.score - a.score);
}