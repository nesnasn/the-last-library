export const THEMES = {
  Fantasy: {
    background: 'radial-gradient(ellipse at 50% 100%, #2C4A38, #16261C 75%)',
    vignette: 'radial-gradient(ellipse at 50% 100%, transparent 30%, rgba(0,0,0,0.35) 100%)',
    particleColor: '#E4C583',
    particleGlow: 'rgba(228,197,131,0.4)',
  },
  Mystery: {
    background: 'radial-gradient(ellipse at 50% 100%, #2C2118, #14100b 80%)',
    vignette: 'radial-gradient(ellipse at 50% 0%, rgba(0,0,0,0.4) 0%, transparent 60%)',
    particleColor: '#8B8B8B',
    particleGlow: 'rgba(139,139,139,0.35)',
  },
  Romance: {
    background: 'radial-gradient(ellipse at 50% 100%, #B8703A, #5C2C22 80%)',
    vignette: 'radial-gradient(ellipse at 50% 100%, transparent 30%, rgba(0,0,0,0.35) 100%)',
    particleColor: '#F3D9A8',
    particleGlow: 'rgba(243,217,168,0.4)',
  },
  Horror: {
    background: 'radial-gradient(ellipse at 50% 100%, #2a2a2a, #0d0d0d 80%)',
    vignette: 'radial-gradient(ellipse at 50% 0%, rgba(0,0,0,0.5) 0%, transparent 60%)',
    particleColor: '#9a9a9a',
    particleGlow: 'rgba(154,154,154,0.35)',
  },
  Default: {
    background: 'radial-gradient(ellipse at 50% 100%, #EFE3C8, #D4AF6A 100%)',
    vignette: 'radial-gradient(ellipse at 50% 100%, transparent 30%, rgba(0,0,0,0.15) 100%)',
    particleColor: '#C98A3B',
    particleGlow: 'rgba(201,138,59,0.35)',
  },
};

export function getThemeForBook(book) {
  if (!book || !book.genre) return THEMES.Default;

  const priorityOrder = ['Horror', 'Romance', 'Mystery', 'Fantasy'];
  const matchedGenre = priorityOrder.find((g) => book.genre.includes(g));

  return matchedGenre ? THEMES[matchedGenre] : THEMES.Default;
}