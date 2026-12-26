
const API_BASE = "/api";

let allBooks = [];
let allMembers = [];
let allLoans = [];

// ========================================
// LOAD DATA WHEN PAGE OPENS
// ========================================

document.addEventListener("DOMContentLoaded", () => {
    loadBooks();
    loadMembers();
    loadLoans();
});


// ========================================
// BOOK MANAGEMENT
// ========================================

// Load books
async function loadBooks() {
    try {
        const response = await fetch(`${API_BASE}/books`);

        if (!response.ok) {
            throw new Error("Unable to load books");
        }

        allBooks = await response.json();

        displayBooks(allBooks);
        updateDashboard();

    } catch (error) {
        console.error("Book loading error:", error);

        const bookList = document.getElementById("bookList");

        if (bookList) {
            bookList.textContent =
                "Unable to load books. Check the server.";
        }
    }
}


// Display books
function displayBooks(books) {
    const bookList = document.getElementById("bookList");

    if (!bookList) return;

    bookList.innerHTML = "";

    if (!books || books.length === 0) {
        bookList.textContent = "No books found.";
        return;
    }

    books.forEach(book => {
        const card = document.createElement("div");
        card.className = "book-card";

        const cover = document.createElement("img");
        cover.className = "book-cover";
        cover.alt = `${book.title} cover`;

        cover.src = book.coverImage ||
            "https://placehold.co/300x400?text=Book+Cover";

        cover.onerror = function () {
            this.onerror = null;
            this.src =
                "https://placehold.co/300x400?text=Book+Cover";
        };

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = `Author: ${book.author}`;

        const isbn = document.createElement("p");
        isbn.textContent = `ISBN: ${book.isbn}`;

        const category = document.createElement("p");
        category.textContent = `Category: ${book.category}`;

        const quantity = document.createElement("p");
        quantity.textContent =
            `Available: ${book.availableQuantity} / ${book.quantity}`;

        const actions = document.createElement("div");
        actions.className = "book-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            editBook(book.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteBook(book.id);
        });

        actions.append(editButton, deleteButton);

        card.append(
            cover,
            title,
            author,
            isbn,
            category,
            quantity,
            actions
        );

        bookList.appendChild(card);
    });
}


// Add book
const bookForm = document.getElementById("bookForm");

if (bookForm) {
    bookForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const book = {
            title: document.getElementById("bookTitle").value.trim(),
            author: document.getElementById("bookAuthor").value.trim(),
            isbn: document.getElementById("bookISBN").value.trim(),
            category: document.getElementById("bookCategory").value.trim(),
            coverImage: document.getElementById("bookCoverImage").value.trim(),
            quantity: Number(
                document.getElementById("bookQuantity").value
            )
        };

        try {
            const response = await fetch(`${API_BASE}/books`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(book)
            });

            if (!response.ok) {
                throw new Error(await response.text());
            }

            alert("Book added successfully!");

            bookForm.reset();

            await loadBooks();

        } catch (error) {
            alert(error.message);
        }
    });
}


// Edit book
async function editBook(id) {
    const book = allBooks.find(item => item.id === id);

    if (!book) return;

    const title = prompt("Enter book title:", book.title);
    if (title === null) return;

    const author = prompt("Enter author:", book.author);
    if (author === null) return;

    const isbn = prompt("Enter ISBN:", book.isbn);
    if (isbn === null) return;

    const category = prompt("Enter category:", book.category);
    if (category === null) return;

    const quantityInput = prompt(
        "Enter total quantity:",
        book.quantity
    );

    if (quantityInput === null) return;

    const quantity = Number(quantityInput);

    if (
        !title.trim() ||
        !author.trim() ||
        !isbn.trim() ||
        !category.trim() ||
        !Number.isInteger(quantity) ||
        quantity < 1
    ) {
        alert("Please enter valid book details.");
        return;
    }

    const updatedBook = {
        ...book,
        title: title.trim(),
        author: author.trim(),
        isbn: isbn.trim(),
        category: category.trim(),
        quantity: quantity
    };

    try {
        const response = await fetch(`${API_BASE}/books/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedBook)
        });

        if (!response.ok) {
            throw new Error(await response.text());
        }

        alert("Book updated successfully!");

        await loadBooks();

    } catch (error) {
        alert(error.message);
    }
}


// Delete book
async function deleteBook(id) {
    if (!confirm("Are you sure you want to delete this book?")) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/books/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error(await response.text());
        }

        alert("Book deleted successfully!");

        await loadBooks();

    } catch (error) {
        alert(error.message);
    }
}


// Search books
async function searchBooks() {
    const searchElement = document.getElementById("searchInput");

    if (!searchElement) return;

    const keyword = searchElement.value.trim();

    if (!keyword) {
        loadBooks();
        return;
    }

    try {
        const response = await fetch(
            `${API_BASE}/books/search?title=${encodeURIComponent(keyword)}`
        );

        if (!response.ok) {
            throw new Error("Book search failed");
        }

        const books = await response.json();

        displayBooks(books);

    } catch (error) {
        alert(error.message);
    }
}


// Filter books by category
function filterBooksByCategory() {
    const filterElement = document.getElementById("categoryFilter");

    if (!filterElement) return;

    const category = filterElement.value.trim().toLowerCase();

    const filteredBooks = category
        ? allBooks.filter(book =>
            (book.category || "").toLowerCase() === category
        )
        : allBooks;

    displayBooks(filteredBooks);
}


// ========================================
// MEMBER MANAGEMENT
// ========================================

// Load members
async function loadMembers() {
    try {
        const response = await fetch(`${API_BASE}/members`);

        if (!response.ok) {
            throw new Error("Unable to load members");
        }

        allMembers = await response.json();

        displayMembers(allMembers);
        updateDashboard();

    } catch (error) {
        console.error("Member loading error:", error);
    }
}


// Display members
function displayMembers(members) {
    const memberList = document.getElementById("memberList");

    if (!memberList) return;

    memberList.innerHTML = "";

    if (!members || members.length === 0) {
        memberList.textContent = "No members found.";
        return;
    }

    members.forEach(member => {
        const card = document.createElement("div");
        card.className = "book-card";

        const name = document.createElement("h3");
        name.textContent = member.fullName;

        const email = document.createElement("p");
        email.textContent = `Email: ${member.email}`;

        const phone = document.createElement("p");
        phone.textContent = `Phone: ${member.phone}`;

        const type = document.createElement("p");
        type.textContent = `Membership: ${member.membershipType}`;

        const actions = document.createElement("div");
        actions.className = "book-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            editMember(member.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteMember(member.id);
        });

        actions.append(editButton, deleteButton);

        card.append(name, email, phone, type, actions);

        memberList.appendChild(card);
    });
}


// Add member
const memberForm = document.getElementById("memberForm");

if (memberForm) {
    memberForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const member = {
            fullName: document.getElementById("memberName").value.trim(),
            email: document.getElementById("memberEmail").value.trim(),
            phone: document.getElementById("memberPhone").value.trim(),
            membershipType:
                document.getElementById("membershipType").value
        };

        try {
            const response = await fetch(`${API_BASE}/members`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(member)
            });

            if (!response.ok) {
                throw new Error(await response.text());
            }

            alert("Member registered successfully!");

            memberForm.reset();

            await loadMembers();

        } catch (error) {
            alert(error.message);
        }
    });
}


// Search members
async function searchMembers() {
    const searchElement =
        document.getElementById("memberSearchInput");

    if (!searchElement) return;

    const keyword = searchElement.value.trim();

    if (!keyword) {
        loadMembers();
        return;
    }

    try {
        const response = await fetch(
            `${API_BASE}/members/search?name=${encodeURIComponent(keyword)}`
        );

        if (!response.ok) {
            throw new Error("Member search failed");
        }

        const members = await response.json();

        displayMembers(members);

    } catch (error) {
        alert(error.message);
    }
}


// Edit member
async function editMember(id) {
    const member = allMembers.find(item => item.id === id);

    if (!member) return;

    const fullName = prompt("Enter member name:", member.fullName);
    if (fullName === null) return;

    const email = prompt("Enter email:", member.email);
    if (email === null) return;

    const phone = prompt("Enter phone:", member.phone);
    if (phone === null) return;

    const membershipType = prompt(
        "Enter membership type:",
        member.membershipType
    );

    if (membershipType === null) return;

    if (
        !fullName.trim() ||
        !email.trim() ||
        !phone.trim() ||
        !membershipType.trim()
    ) {
        alert("Please enter all member details.");
        return;
    }

    const updatedMember = {
        ...member,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        membershipType: membershipType.trim()
    };

    try {
        const response = await fetch(`${API_BASE}/members/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedMember)
        });

        if (!response.ok) {
            throw new Error(await response.text());
        }

        alert("Member updated successfully!");

        await loadMembers();

    } catch (error) {
        alert(error.message);
    }
}


// Delete member
async function deleteMember(id) {
    if (!confirm("Are you sure you want to delete this member?")) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/members/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error(await response.text());
        }

        alert("Member deleted successfully!");

        await loadMembers();

    } catch (error) {
        alert(error.message);
    }
}


// ========================================
// LOAN MANAGEMENT
// ========================================

// Load loans
async function loadLoans() {
    try {
        const response = await fetch(`${API_BASE}/loans`);

        if (!response.ok) {
            throw new Error("Unable to load loan records");
        }

        allLoans = await response.json();

        displayLoans(allLoans);
        updateDashboard();

    } catch (error) {
        console.error("Loan loading error:", error);
    }
}


// Display loans
function displayLoans(loans) {
    const loanList = document.getElementById("loanList");

    if (!loanList) return;

    loanList.innerHTML = "";

    if (!loans || loans.length === 0) {
        loanList.textContent = "No loan records found.";
        return;
    }

    loans.forEach(loan => {
        const card = document.createElement("div");
        card.className = "book-card";

        const heading = document.createElement("h3");
        heading.textContent = `Loan ID: ${loan.id}`;

        const book = document.createElement("p");
        book.textContent = `Book ID: ${loan.bookId}`;

        const member = document.createElement("p");
        member.textContent = `Member ID: ${loan.memberId}`;

        const issueDate = document.createElement("p");
        issueDate.textContent = `Issue Date: ${loan.issueDate}`;

        const dueDate = document.createElement("p");
        dueDate.textContent = `Due Date: ${loan.dueDate}`;

        const status = document.createElement("p");
        status.textContent = `Status: ${loan.status}`;

        card.append(
            heading,
            book,
            member,
            issueDate,
            dueDate,
            status
        );

        if (loan.status === "ISSUED") {
            const returnButton = document.createElement("button");

            returnButton.type = "button";
            returnButton.textContent = "Return Book";

            returnButton.addEventListener("click", () => {
                returnBook(loan.id);
            });

            card.appendChild(returnButton);
        }

        loanList.appendChild(card);
    });
}


// Issue book
const loanForm = document.getElementById("loanForm");

if (loanForm) {
    loanForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const bookId =
            document.getElementById("loanBookId").value;

        const memberId =
            document.getElementById("loanMemberId").value;

        try {
            const response = await fetch(
                `${API_BASE}/loans/issue?bookId=${encodeURIComponent(bookId)}&memberId=${encodeURIComponent(memberId)}`,
                {
                    method: "POST"
                }
            );

            if (!response.ok) {
                throw new Error(await response.text());
            }

            alert("Book issued successfully!");

            loanForm.reset();

            await Promise.all([
                loadLoans(),
                loadBooks()
            ]);

        } catch (error) {
            alert(error.message);
        }
    });
}


// Return book
async function returnBook(loanId) {
    if (!confirm("Confirm book return?")) {
        return;
    }

    try {
        const response = await fetch(
            `${API_BASE}/loans/return/${loanId}`,
            {
                method: "PUT"
            }
        );

        if (!response.ok) {
            throw new Error(await response.text());
        }

        alert("Book returned successfully!");

        await Promise.all([
            loadLoans(),
            loadBooks()
        ]);

    } catch (error) {
        alert(error.message);
    }
}


// ========================================
// DASHBOARD STATISTICS
// ========================================

function updateDashboard() {
    const totalBooks = allBooks.length;
    const totalMembers = allMembers.length;

    const activeLoans = allLoans.filter(
        loan => loan.status === "ISSUED"
    ).length;

    const returnedBooks = allLoans.filter(
        loan => loan.status === "RETURNED"
    ).length;

    const totalBooksElement =
        document.getElementById("totalBooks");

    const totalMembersElement =
        document.getElementById("totalMembers");

    const activeLoansElement =
        document.getElementById("activeLoans");

    const returnedBooksElement =
        document.getElementById("returnedBooks");

    if (totalBooksElement) {
        totalBooksElement.textContent = totalBooks;
    }

    if (totalMembersElement) {
        totalMembersElement.textContent = totalMembers;
    }

    if (activeLoansElement) {
        activeLoansElement.textContent = activeLoans;
    }

    if (returnedBooksElement) {
        returnedBooksElement.textContent = returnedBooks;
    }

    // Calculate book copies
    let totalCopies = 0;
    let availableCopies = 0;

    allBooks.forEach(book => {
        totalCopies += Number(book.quantity || 0);

        availableCopies += Number(
            book.availableQuantity || 0
        );
    });

    const issuedCopies = totalCopies - availableCopies;

    const totalCopiesElement =
        document.getElementById("reportTotalCopies");

    const availableCopiesElement =
        document.getElementById("reportAvailableCopies");

    const issuedCopiesElement =
        document.getElementById("reportIssuedCopies");

    if (totalCopiesElement) {
        totalCopiesElement.textContent = totalCopies;
    }

    if (availableCopiesElement) {
        availableCopiesElement.textContent = availableCopies;
    }

    if (issuedCopiesElement) {
        issuedCopiesElement.textContent = issuedCopies;
    }

    displayAvailabilityReport();

    // Update category statistics
    displayCategorySummary();
    displayCategoryChart();
}


// ========================================
// BOOK AVAILABILITY REPORT
// ========================================

function displayAvailabilityReport() {
    const report =
        document.getElementById("availabilityReport");

    if (!report) return;

    report.innerHTML = "";

    if (allBooks.length === 0) {
        report.textContent = "No book records available.";
        return;
    }

    allBooks.forEach(book => {
        const total = Number(book.quantity || 0);

        const available =
            Number(book.availableQuantity || 0);

        const issued = total - available;

        const card = document.createElement("div");
        card.className = "availability-card";

        const title = document.createElement("h4");
        title.textContent = book.title;

        const totalText = document.createElement("p");
        totalText.textContent = `Total Copies: ${total}`;

        const availableText = document.createElement("p");
        availableText.textContent =
            `Available Copies: ${available}`;

        const issuedText = document.createElement("p");
        issuedText.textContent =
            `Issued Copies: ${issued}`;

        const status = document.createElement("p");

        if (available === 0) {
            status.textContent =
                "Status: Currently Unavailable";

        } else if (available < total) {
            status.textContent =
                "Status: Partially Available";

        } else {
            status.textContent =
                "Status: Available";
        }

        card.append(
            title,
            totalText,
            availableText,
            issuedText,
            status
        );

        report.appendChild(card);
    });
}


// ========================================
// BOOK CATEGORY SUMMARY CARDS
// ========================================

function displayCategorySummary() {
    const summary =
        document.getElementById("categorySummary");

    if (!summary) return;

    summary.innerHTML = "";

    if (!allBooks || allBooks.length === 0) {
        summary.textContent = "No category data available.";
        return;
    }

    const categoryCounts = {};

    // Count book records by category
    allBooks.forEach(book => {
        const category =
            (book.category || "Uncategorized").trim();

        categoryCounts[category] =
            (categoryCounts[category] || 0) + 1;
    });

    // Create one summary card per category
    Object.entries(categoryCounts)
        .sort((a, b) => a[0].localeCompare(b[0]))
        .forEach(([category, count]) => {

            const card = document.createElement("div");
            card.className = "category-summary-card";

            const heading = document.createElement("h3");
            heading.textContent = category;

            const number = document.createElement("p");
            number.textContent = count;

            const description = document.createElement("span");
            description.textContent =
                count === 1 ? "Book Record" : "Book Records";

            card.append(
                heading,
                number,
                description
            );

            summary.appendChild(card);
        });
}


// ========================================
// BOOK CATEGORY BAR CHART
// ========================================

function displayCategoryChart() {
    const categoryChart =
        document.getElementById("categoryChart");

    if (!categoryChart) return;

    categoryChart.innerHTML = "";

    if (!allBooks || allBooks.length === 0) {
        categoryChart.textContent =
            "No book categories available.";
        return;
    }

    const categoryCounts = {};

    // Calculate category counts
    allBooks.forEach(book => {
        const category =
            (book.category || "Uncategorized").trim();

        categoryCounts[category] =
            (categoryCounts[category] || 0) + 1;
    });

    const entries = Object.entries(categoryCounts);

    const maxCount = Math.max(
        ...entries.map(entry => entry[1])
    );

    // Create chart bars
    entries
        .sort((a, b) => a[0].localeCompare(b[0]))
        .forEach(([category, count]) => {

            const item = document.createElement("div");
            item.className = "category-chart-item";

            const label = document.createElement("div");
            label.className = "category-chart-label";

            const categoryName = document.createElement("span");
            categoryName.textContent = category;

            const categoryCount = document.createElement("span");
            categoryCount.textContent =
                `${count} ${count === 1 ? "book" : "books"}`;

            label.append(
                categoryName,
                categoryCount
            );

            const track = document.createElement("div");
            track.className = "category-chart-track";

            const bar = document.createElement("div");
            bar.className = "category-chart-bar";

            const percentage = (count / maxCount) * 100;

            bar.style.width = `${percentage}%`;

            track.appendChild(bar);

            item.append(
                label,
                track
            );

            categoryChart.appendChild(item);
        });
}
