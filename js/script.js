function generateBooksItem(id, title, author, year, isComplete = false) {
    return {
        id,
        title,
        author,
        year,
        isComplete
    };
};
function putItemBooks() {
    const id = new Date().getTime()
    const title = document.getElementById('title').value
    const author = document.getElementById('author').value
    const year = Number(document.getElementById('year').value)
    const isComplete = document.getElementById('readCheck').checked
    return generateBooksItem(id, title, author, year, isComplete)
}

function checkStorage() {
    return typeof (Storage) !== "undefined"
}

function savedBooks(book) {
    if (checkStorage()) {
        const existingBooks = JSON.parse(localStorage.getItem('books')) || []

        existingBooks.push(book)
        localStorage.setItem("books", JSON.stringify(existingBooks))
    }
}
year
function setBooksItem() {
    if (checkStorage()) {
        const newBooks = putItemBooks()
        savedBooks(newBooks)
        displayBooksDiv()
    }
}
function displayBooksDiv(filteredBooks = null) {
    const unreadBooksDiv = document.getElementById('unread')
    const alreadyReadBooksDiv = document.getElementById('alreadyRead')

    unreadBooksDiv.innerHTML = ''
    alreadyReadBooksDiv.innerHTML = ''

    const books = filteredBooks || JSON.parse(localStorage.getItem('books')) || []

    books.forEach(book => {
        const bookElement = document.createElement('div')
        bookElement.classList.add('books-item')
        bookElement.innerHTML = `
    <ul>
    <li class='title'>${book.title}</li>
    <li><span class='explain'>penulis : </span>${book.author}</li>
    <li><span class='explain'>Tahun Terbit : </span>${book.year}</li>
    </ul>
    <div class='btn-content'>
    <button onClick="moveToRead(${book.id})">
   ${book.isComplete ? '<i class="fa-solid fa-rotate-left"></i>' : '<i class="fa-regular fa-circle-check"></i>'}
   </button>
   <button onClick="removeBooks(${book.id})"><i class="fa-solid fa-trash"></i></button>
   </div>
    `;
        if (book.isComplete) {
            alreadyReadBooksDiv.appendChild(bookElement)
        } else {
            unreadBooksDiv.appendChild(bookElement)
        }
    });
}
function removeBooks(bookId) {
    const books = JSON.parse(localStorage.getItem('books')) || []
    const updatedBooks = books.filter(book => book.id !== bookId)
    const convincing = confirm('apakah anda yakin menghapus buku ini?')
    if (convincing === true) {
        localStorage.setItem('books', JSON.stringify(updatedBooks))
        displayBooksDiv()
    }
}
function moveToRead(bookId) {
    const books = JSON.parse(localStorage.getItem('books')) || []
    const updatedBooks = books.map(book => {
        if (book.id === bookId) {
            book.isComplete = !(book.isComplete);
        }
        return book;
    })

    localStorage.setItem('books', JSON.stringify(updatedBooks))
    displayBooksDiv();
}

document.getElementById('onSave').addEventListener('click', function () {
    const checkInput = putItemBooks()
    const existingBook = JSON.parse(localStorage.getItem('books')) || []
    const isBooksExist = existingBook.some(existingBooks =>
        checkInput.title === existingBooks.title &&
        checkInput.author === existingBooks.author &&
        checkInput.year === existingBooks.year
    )
    if (!checkInput.title || !checkInput.author || !checkInput.year) {
        return alert('harap isi input!')
    } else {
        if (isBooksExist) {
            return alert('data buku sudah tersimpan!')
        } else {
            setBooksItem()
        }
    }
})

document.getElementById('onReset').addEventListener('click', () => {
    const convincing = confirm('apakah anda yakin untuk menghapus semua buku anda?')
    if (convincing === true) {
        localStorage.removeItem('books')
        displayBooksDiv();
    }
})

document.getElementById('search').addEventListener('input', function () {
    const searchValue = this.value.toLowerCase();
    const books = JSON.parse(localStorage.getItem('books')) || []
    const filteredBooks = books.filter(book => {
        return book.title.toLowerCase().includes(searchValue) ||
            book.author.toLowerCase().includes(searchValue) ||
            book.year.toString().includes(searchValue.toString())
    })
    displayBooksDiv(filteredBooks);
})


document.addEventListener('DOMContentLoaded', () => {
    displayBooksDiv()
})