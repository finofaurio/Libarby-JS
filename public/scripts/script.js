console.log("i'm ok????")
//books
// reminder, create classes bruh
class libraryCat {
    constructor(id, tit) {
        this.id = id;
        this.tit = tit;
    }
//im dumb as hell man....
    description() {
        return `${this.tit} by ${this.aut} is a ${this.cat} book.`;
    }
    
}

class Book extends libraryCat {
    #stk = 0;
    constructor(id = null, tit, aut, cat, isbn = null, stk = 0, rev = null) {
        super(id, tit, aut, cat);
        this.aut = aut || "Unknown Author";
        this.cat = cat || "Uncategorized";
        this.isbn = isbn || null;
        this.#stk = stk;
        this.rev = rev || "noonelikesthisbook.com."; 
    }
    get stock() {
        return this.#stk;
    }
    set stock(value) {
        const stockNum = Number(value);
        if (!Number.isInteger(value) || value < 0) {
            console.error("Stock cannot be negative or non-int.");
            return;
        }
        this.#stk = stockNum;
    }
    isGut() {
        return this.#stk > 0;
    }
    toJSON() {
        return { id: this.id, tit: this.tit, aut: this.aut, cat: this.cat, isbn: this.isbn, stk: this.#stk, rev: this.rev };
    } //pls work pls work pls work pls work pls work pls work pls work pls work  pleeeeeeeeeeeeeease °,^ °, please...
};



const library = [
    new Book(1, "Ingles II", "dude...", "Self-Learning", null, 4, "Lern stuf from da englich gramar wit text n stuf"),
    new Book(2, "Joyland", "Stephen King", "Horror", null, 4, "Look out in the wonderful parks of joyland, where misterious things had happend in the past, and solve a serial killer's mistery."),
    new Book(3, "Arsene Lupin", "Maurice Leblanc", "Adventure", null, 3, "Follow the exploits of the famous gentleman thief Arsene Lupin."),
    new Book(4, "Repeat After Me", "Fernanfloo", "Comedy", null, 3, "NO PODEMOS, NO PODEMOS, NO PODEMOS, NO PODEMOS, NO PODEMOS, NO PODEMOS, NO PODEMOS, NO PODEMOS, NO PODEMOS, NO PODEMOS, NO PODEMOS"),
    new Book(5, "The Great Gatsby", "F. Scott Fitzgerald", "Fiction", null, 5, "have'nt read it... honest")
];


//section for catalog
function showBooks(list){
    const catalog = document.getElementById("catalog");
    catalog.innerHTML = "";
    
    //remember to create an if state if it cant find any books saying ("no books yet bro...")
    if (!list) {
        catalog.innerHTML = "<h2 class='text-center fs-1'>kernel-Panic lol</h2>";
        return;
    }

    if (list.length === 0) {
        catalog.innerHTML = "<h2 class='text-center fs-1'>No books yet bro...</h2>";
        return;
    }

    list.forEach((book) => {
        const cardColumn = document.createElement("div");
        cardColumn.className = "p-1 ms-0";

        cardColumn.innerHTML = `
            <article class="card lb-card text-center" id="b${book.id}">
                <img src="img/lib${book.id}.jpg" onerror="this.src='img/no-lib.jpg'" class="card-img-top lb-card-img">
                <div class="card-body">
                    <h5 class="card-title text-truncate d-inline-block">${book.tit || "Untitled"}</h5>
                    <p class="card-text text-truncate d-inline-block">${book.aut || "author-error"}<br>${book.cat || "category-error"}</p>
                    <button type="button" class="btn btn-primary stretched-link" data-bs-toggle="modal" data-bs-target="#exampleModal" id="btn${book.id}" onclick="BookDetails(${book.id})">
                        View book
                    </button>
                </div>
            </article>
        `;

        catalog.appendChild(cardColumn);
    });
}
showBooks(library)


//seccion for search bar

const searchBook = document.getElementById("search");
searchBook.addEventListener("input", () => {
    const text = searchBook.value.toLowerCase().trim();
    const found = library.filter((book) =>
        (book.tit || "").toLowerCase().includes(text) ||
        (book.aut || "").toLowerCase().includes(text)
    );

    showBooks(found);
});

//section for modal

function BookDetails(bookId) {
    const bookDetail = document.getElementById("BookDetail");
    const book = library.find((book) => book.id === bookId);

    if (!book) {
        bookDetail.innerHTML = "<h3 class='text-center'>Book not found, yer wanker.</h3>";
        return;
    }

    bookDetail.innerHTML = `
        <div class="row" id="b${book.id}">
            <div class="col-lg-5">
                <img class="lg-modal-img lb-card-img" src="img/lib${book.id}.jpg" onerror="this.src='img/no-lib.jpg'" alt="${book.tit || "Untitled"}">
            </div>
            <div class="col-lg-7">
                <div class="border-bottom border-warning border-3 mb-0">
                    <h3>${book.tit || "Untitled"}</h3>
                    <p>${book.aut || "Unknown Author"}<br>${book.cat || "Unknown Category"}</p>
                </div>
                <div class="book-resume">
                    ${book.rev || "nothing here, get out"}
                </div>
            </div>
        </div>
        <div id="modal-buttons" class="gap-2 d-flex justify-content-end align-items-end lb-modal-btn">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            <button type="button" class="btn btn-primary" id="sub-btn">subscribe</button>
        </div>
    `;
}


//seccion for sidebar y prestamos

document.addEventListener('DOMContentLoaded', () => {
    const bookDetail = document.getElementById('BookDetail');
    const borrowed = document.getElementById('bookBorrow');

    const noBooks = () => {
        if (!borrowed.querySelector('[data-book-id]')) {
            borrowed.innerHTML = "<p class='text-center'>Borrow a book.</p>";
        }
    };
    noBooks();

    bookDetail.addEventListener('click', (event) => {
        const subButton = event.target.closest('#sub-btn');
        if (!subButton) return;

        const bookRow = subButton.closest('#modal-buttons')?.previousElementSibling;
        const bookId = Number(bookRow?.id.slice(1));
        const book = library.find((item) => item.id === bookId);
        if (!book) return;

        const existingCard = borrowed.querySelector(`[data-book-id="${bookId}"]`);
        if (existingCard) {
            existingCard.remove();
        } else {
            borrowed.querySelector('p.text-center')?.remove();
            borrowed.insertAdjacentHTML('beforeend', `
                <div data-book-id="${bookId}">
                    <div class="lb-borrow text-center lb-card">
                        <h3 class="lb-borrow-title">${book.tit || 'Untitled'}</h3>
                    </div>
                </div>
            `);
        }

        subButton.textContent = existingCard ? 'Subscribe' : 'Unsubscribe';
        noBooks();
    });
})
