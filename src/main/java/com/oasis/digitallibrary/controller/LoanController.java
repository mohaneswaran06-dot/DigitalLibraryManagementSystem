
package com.oasis.digitallibrary.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.oasis.digitallibrary.entity.Loan;
import com.oasis.digitallibrary.service.LoanService;

@RestController
@RequestMapping("/api/loans")
@CrossOrigin(origins = "*")
public class LoanController {

    private final LoanService loanService;

    public LoanController(LoanService loanService) {
        this.loanService = loanService;
    }

    // Issue a book
    @PostMapping("/issue")
    public Loan issueBook(
            @RequestParam Long bookId,
            @RequestParam Long memberId) {

        return loanService.issueBook(bookId, memberId);
    }

    // Get all loan records
    @GetMapping
    public List<Loan> getAllLoans() {
        return loanService.getAllLoans();
    }

    // Get loans for a member
    @GetMapping("/member/{memberId}")
    public List<Loan> getMemberLoans(
            @PathVariable Long memberId) {

        return loanService.getMemberLoans(memberId);
    }

    // Return a book
    @PutMapping("/return/{loanId}")
    public Loan returnBook(
            @PathVariable Long loanId) {

        return loanService.returnBook(loanId);
    }
}
