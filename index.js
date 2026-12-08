const express = require('express');
const app = express();
app.use(express.json());
let books = [
    { id: 1, title: 'Clean Code', author: 'Robert Martin' },
    { id: 2, title: 'The Pragmatic Programmer', author: 'Andrew Hunt' },
];
app.get('/', (req, res) => {
    res.json({ message: 'Hello API' });
});
app.get('/books', (req, res) => {
    res.json(books);
});
app.get('/books/:id', (req, res) => {
    const id = Number(req.params.id);
    const book = books.find(b => b.id === id);
    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
});

app.listen(3000, () => console.log('Running on 3000'));