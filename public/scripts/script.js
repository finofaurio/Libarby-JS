console.log("i'm ok????")
//books
const library = [
    {id: 1, tit:"Ingles II", aut:"dude...", cat:"Self-Learning", stk: 4, rev: "Lern stuf from da englich gramar wit text n stuf"},
    {id: 2, tit:"Joyland", aut:"Stephen King", cat:"Horror", stk: 4, rev: "Look out in the wonderful parks of joyland, where misterious things had happend in the past, and solve a serial killer's mistery."},
    {id: 3, tit:"", aut:"", cat:"", stk: 3},
    {id: 4, tit:"Repeat After Me", aut:"Fernanfloo", cat:"Comedy", stk: 3, rev: "lololololololololololololo"},
    {id: 5, tit:"The Great Gatsby", aut:"F. Scott Fitzgerald", cat:"Fiction", stk: 5, rev:"have'nt read it"}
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
                    <h5 class="card-title">${book.tit || "Untitled"}</h5>
                    <p class="card-text">${book.aut || "title-error"}<br>${book.cat || "category-error"}</p>
                    <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
                        View book
                    </button>
                </div>
            </article>
        `;

        catalog.appendChild(cardColumn);
    });
}
showBooks(library)


//section for modal

function BookDetails(book) {
    const modalDetail = document.getElementById("BookDetail");
    modalDetail.innerHTML = "";
    
    library.forEach((book) => {
        const bookDetail = document.createElement("div");
        bookDetail.className = "row";
        bookDetail.innerHTML = `
            
        `;
        });

BookDetails(library)
}


//seccion for sidebar



//seccion for search bar
