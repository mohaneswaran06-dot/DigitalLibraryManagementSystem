
package com.oasis.digitallibrary.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.oasis.digitallibrary.entity.Book;
import com.oasis.digitallibrary.repository.BookRepository;

@Service
public class BookService {

    private final BookRepository bookRepository;

    public BookService(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    // Add a new book
    public Book addBook(Book book) {

        if (bookRepository.existsByIsbn(book.getIsbn())) {
            throw new RuntimeException("ISBN already exists");
        }

        if (book.getQuantity() < 1) {
            throw new RuntimeException("Quantity must be at least 1");
        }

        book.setAvailableQuantity(book.getQuantity());

        return bookRepository.save(book);
    }

    // Get all books
    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    // Get book by ID
    public Book getBookById(Long id) {

        return bookRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Book not found with ID: " + id));
    }

    // Update book
    public Book updateBook(Long id, Book updatedBook) {

        Book existingBook = getBookById(id);

        int borrowedBooks =
                existingBook.getQuantity()
                - existingBook.getAvailableQuantity();

        if (updatedBook.getQuantity() < borrowedBooks) {
            throw new RuntimeException(
                    "Quantity cannot be less than borrowed books"
            );
        }

        if (!existingBook.getIsbn().equals(updatedBook.getIsbn())
                && bookRepository.existsByIsbn(updatedBook.getIsbn())) {
            throw new RuntimeException("ISBN already exists");
        }

        existingBook.setTitle(updatedBook.getTitle());
        existingBook.setAuthor(updatedBook.getAuthor());
        existingBook.setIsbn(updatedBook.getIsbn());
        existingBook.setCategory(updatedBook.getCategory());

        existingBook.setQuantity(updatedBook.getQuantity());

        existingBook.setAvailableQuantity(
                updatedBook.getQuantity() - borrowedBooks
        );

        return bookRepository.save(existingBook);
    }

    // Delete book
    public void deleteBook(Long id) {

        Book book = getBookById(id);

        bookRepository.delete(book);
    }

    // Search by title
    public List<Book> searchByTitle(String title) {
        return bookRepository.findByTitleContainingIgnoreCase(title);
    }

    // Search by author
    public List<Book> searchByAuthor(String author) {
        return bookRepository.findByAuthorContainingIgnoreCase(author);
    }

    // Search by category
    public List<Book> searchByCategory(String category) {
        return bookRepository.findByCategoryIgnoreCase(category);
    }
}
