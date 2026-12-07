console.log("i'm ok????")
//books
const library = [
    {id: 1, tit:"Ingles II", aut:"Kitten", cat:"Self-Learning", stk: 4},
    {id: 2, tit:"", aut:"", cat:"", stk: 4},
    {id: 3, tit:"", aut:"", cat:"", stk: 3},
    {id: 4, tit:"Repeat After Me", aut:"Fernanfloo", cat:"Comedy", stk: 3}
];


//section for catalog
function showBooks(list){
    const catalog = document.getElementById("catalog");
    catalog.innerHTML = "";

    if (!list || list.length === 0) {
        catalog.innerHTML = "<p>No books yet bro...</p>";
        return;
    }

    list.forEach((book) => {
        const cardColumn = document.createElement("div");
        cardColumn.className = "col-lg-3";

        cardColumn.innerHTML = `
            <article class="card lb-card" id="b${book.id}">
                <img src="img/dump-files/lib${book.id}.jpg"
                     class="card-img-top lb-card-img"
                     alt="${book.tit || "Book cover"}">
                <div class="card-body">
                    <h4 class="card-title">${book.tit || "Untitled"}</h4>
                    <p class="card-text">${book.aut || "Unknown author"}<br>${book.cat || "Uncategorized"} - Stock: ${book.stk}</p>
                    <button type="button"
                            class="btn btn-primary"
                            data-bs-toggle="modal"
                            data-bs-target="#exampleModal">
                        View book
                    </button>
                </div>
            </article>
        `;

        catalog.appendChild(cardColumn);
    });
}

showBooks(library)
        //create an if state if it cant find any books saying ("no books yet bro...")

//section for modal



//seccion for sidebar



//seccion for search bar
