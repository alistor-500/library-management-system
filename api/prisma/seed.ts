import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const genres = ['Fiction', 'Science', 'History', 'Technology'];

const books = [
  { title: 'Things Fall Apart', author: 'Chinua Achebe', year: 1958, genre: 'Fiction' },
  { title: 'Half of a Yellow Sun', author: 'Chimamanda Ngozi Adichie', year: 2006, genre: 'Fiction' },
  { title: '1984', author: 'George Orwell', year: 1949, genre: 'Fiction' },
  { title: 'The Alchemist', author: 'Paulo Coelho', year: 1988, genre: 'Fiction' },
  { title: 'Pride and Prejudice', author: 'Jane Austen', year: 1813, genre: 'Fiction' },
  { title: 'A Brief History of Time', author: 'Stephen Hawking', year: 1988, genre: 'Science' },
  { title: 'The Selfish Gene', author: 'Richard Dawkins', year: 1976, genre: 'Science' },
  { title: 'Cosmos', author: 'Carl Sagan', year: 1980, genre: 'Science' },
  { title: 'Silent Spring', author: 'Rachel Carson', year: 1962, genre: 'Science' },
  { title: 'Sapiens', author: 'Yuval Noah Harari', year: 2011, genre: 'History' },
  { title: 'Guns, Germs, and Steel', author: 'Jared Diamond', year: 1997, genre: 'History' },
  { title: 'The Diary of a Young Girl', author: 'Anne Frank', year: 1947, genre: 'History' },
  { title: 'Clean Code', author: 'Robert C. Martin', year: 2008, genre: 'Technology' },
  { title: 'The Pragmatic Programmer', author: 'Andrew Hunt and David Thomas', year: 1999, genre: 'Technology' },
  { title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', year: 2017, genre: 'Technology' },
  { title: 'Introduction to Algorithms', author: 'Thomas H. Cormen et al.', year: 1990, genre: 'Technology' },
];

const spaces = [
  { name: 'Study Room A', capacity: 4 },
  { name: 'Study Room B', capacity: 6 },
  { name: 'Quiet Pod 1', capacity: 1 },
];

async function main() {
  // Genres (name is unique, so upsert is safe to re-run)
  const genreIds: Record<string, number> = {};
  for (const name of genres) {
    const genre = await prisma.genre.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    genreIds[name] = genre.id;
  }

  // Books (skip any whose title already exists)
  for (const b of books) {
    const existing = await prisma.book.findFirst({ where: { title: b.title } });
    if (!existing) {
      await prisma.book.create({
        data: {
          title: b.title,
          author: b.author,
          publishedYear: b.year,
          copiesAvailable: 3,
          genreId: genreIds[b.genre],
        },
      });
    }
  }

  // Study spaces
  for (const s of spaces) {
    await prisma.space.upsert({
      where: { name: s.name },
      update: {},
      create: s,
    });
  }

  console.log('Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());