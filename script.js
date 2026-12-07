// Base URL of your backend API
const API_BASE_URL = "http://localhost:8070/api/books"; // Update with your actual backend URL

// DOM Elements
const bookForm = document.getElementById("bookForm");
const fetchAllBooksButton = document.getElementById("fetchAllBooksButton");
const bookList = document.getElementById("bookList");
const fetchIdInput = document.getElementById("fetchId");
const fetchBookButton = document.getElementById("fetchBookButton");
const fetchedBook = document.getElementById("fetchedBook");
const updateButton = document.getElementById("updateButton");
const deleteButton = document.getElementById("deleteButton");

// Add Book
bookForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const description = document.getElementById("description").value;
    const genre = document.getElementById("genre").value;

    const book = { title, author, description, genre };

    try {
        const response = await fetch(API_BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(book),
        });

        if (response.ok) {
            alert("Book added successfully!");
            bookForm.reset();
        } else {
            alert("Failed to add book.");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Error adding book.");
    }
});

// Fetch All Books
fetchAllBooksButton.addEventListener("click", async () => {
    try {
        const response = await fetch(API_BASE_URL);
        const books = await response.json();

        bookList.innerHTML = "";
        books.forEach((book) => {
            const li = document.createElement("li");
            li.textContent = `${book.id}: ${book.title} by ${book.author}`;
            bookList.appendChild(li);
        });
    } catch (error) {
        console.error("Error:", error);
        alert("Error fetching books.");
    }
});

// Fetch Book by ID
fetchBookButton.addEventListener("click", async () => {
    const id = fetchIdInput.value.trim();
    if (!id) {
        alert("Please enter a book ID.");
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/${id}`);
        if (response.ok) {
            const book = await response.json();
            fetchedBook.textContent = `Title: ${book.title}, Author: ${book.author}, Description: ${book.description}, Genre: ${book.genre}`;
        } else {
            fetchedBook.textContent = "Book not found.";
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Error fetching book.");
    }
});

// Update Book
updateButton.addEventListener("click", async () => {
    const id = document.getElementById("updateId").value.trim();
    const title = document.getElementById("updateTitle").value;
    const author = document.getElementById("updateAuthor").value;
    const description = document.getElementById("updateDescription").value;
    const genre = document.getElementById("updateGenre").value;

    const updatedBook = { title, author, description, genre };

    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(updatedBook),
        });

        if (response.ok) {
            alert("Book updated successfully!");
        } else {
            alert("Failed to update book.");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Error updating book.");
    }
});

// Delete Book
deleteButton.addEventListener("click", async () => {
    const id = document.getElementById("deleteId").value.trim();
    if (!id) {
        alert("Please enter a book ID.");
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: "DELETE",
        });

        if (response.ok) {
            alert("Book deleted successfully!");
        } else {
            alert("Failed to delete book.");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Error deleting book.");
    }
});

