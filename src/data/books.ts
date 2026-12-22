// Bookshelf. Add `note` for a line on why you liked a book.
export type Book = { title: string; author: string; note?: string; placeholder?: boolean };

// Leave empty to hide the "Reading now" section.
export const reading: Book[] = [];

export const favourites: Book[] = [
  { title: 'Right Ho, Jeeves', author: 'P. G. Wodehouse' },
  { title: 'The Man Who Solved the Market', author: 'Gregory Zuckerman' },
  { title: 'The Fountainhead', author: 'Ayn Rand' },
];

// Books picked as a good fit; shown on the shelf after the favourites.
export const shelf: Book[] = [
  { title: 'Fooled by Randomness', author: 'Nassim Nicholas Taleb' },
  { title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman' },
  { title: "Liar's Poker", author: 'Michael Lewis' },
  { title: "The Hitchhiker's Guide to the Galaxy", author: 'Douglas Adams' },
  { title: 'Gödel, Escher, Bach', author: 'Douglas Hofstadter' },
];

// Leave empty to hide the "Want to read" section.
export const wantToRead: Book[] = [
  { title: 'The Etymologicon', author: 'Mark Forsyth' },
  { title: 'Superforecasting', author: 'Philip Tetlock and Dan Gardner' },
  { title: 'Atlas Shrugged', author: 'Ayn Rand' },
  { title: 'Pale Blue Dot', author: 'Carl Sagan' },
];
