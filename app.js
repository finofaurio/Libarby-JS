const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use('/librarby', express.static(path.join(__dirname, 'public')));

const library = [
    {id: 1, tit:"Ingles II", aut:"dude...", cat:"Self-Learning", stk: 4, rev: "Lern stuf from da englich gramar wit text n stuf"},
    {id: 2, tit:"Joyland", aut:"Stephen King", cat:"Horror", stk: 4, rev: "Look out in the wonderful parks of joyland, where misterious things had happend in the past, and solve a serial killer's mistery."},
    {id: 3, tit:"Arsene Lupin", aut:"Maurice Leblanc", cat:"Adventure", stk: 3, rev: "Follow the exploits of the famous gentleman thief Arsene Lupin."},
    {id: 4, tit:"Repeat After Me", aut:"Fernanfloo", cat:"Comedy", stk: 3, rev: "NO PODEMOS, NO PODEMOS, NO PODEMOS, NO PODEMOS, NO PODEMOS, NO PODEMOS, NO PODEMOS, NO PODEMOS, NO PODEMOS, NO PODEMOS, NO PODEMOS"},
    {id: 5, tit:"The Great Gatsby", aut:"F. Scott Fitzgerald", cat:"Fiction", stk: 5, rev:"have'nt read it"}
];

app.get('/librarby/api/books', (req, res) => {
    res.json(library);
});

app.get('/librarby/api/books/:id', (req, res) => {
    const bookId = Number(req.params.id);
    const book = library.find(thing => thing.id === bookId);
    if (!book) return res.status(404).json({ error: "Book not found, yer wanker." });
    res.json(book);
});


app.use((req, res) => {
    res.status(404).send(`<h1>Error 404: Resource not found</h1>`)
})

app.listen(3000, () => {
    console.log('http://localhost:3000/librarby');    
});