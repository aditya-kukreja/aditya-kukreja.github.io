// Bookshelf. Add `note` for a line on why you liked a book.
export type Book = { title: string; author: string; note?: string; placeholder?: boolean };

// Leave empty to hide the "Reading now" section.
export const reading: Book[] = [];

export const favourites: Book[] = [
  { title: 'Right Ho, Jeeves', author: 'P. G. Wodehouse' },
  { title: 'The Man Who Solved the Market', author: 'Gregory Zuckerman' },
  { title: 'The Fountainhead', author: 'Ayn Rand' },
];
