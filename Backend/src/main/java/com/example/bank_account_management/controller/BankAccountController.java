package com.example.bank_account_management.controller;

import com.example.bank_account_management.model.BankAccount;
import com.example.bank_account_management.service.BankAccountService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/accounts")
@CrossOrigin(origins = "http://localhost:5173")
public class BankAccountController {

    private final BankAccountService service;

    // Constructor injection
    public BankAccountController(BankAccountService service) {
        this.service = service;
    }

    // CREATE account
    @PostMapping
    public ResponseEntity<BankAccount> createAccount(
            @RequestBody BankAccount account) {

        BankAccount created = service.createAccount(account);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    // READ all accounts
    @GetMapping
    public ResponseEntity<List<BankAccount>> getAllAccounts() {
        return ResponseEntity.ok(service.getAllAccounts());
    }

    // READ account by id
    @GetMapping("/{id}")
    public ResponseEntity<BankAccount> getAccountById(
            @PathVariable String id) {

        return ResponseEntity.ok(service.getAccountById(id));
    }

    // UPDATE account
    @PutMapping("/{id}")
    public ResponseEntity<BankAccount> updateAccount(
            @PathVariable String id,
            @RequestBody BankAccount account) {

        return ResponseEntity.ok(service.updateAccount(id, account));
    }

    // DELETE account
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAccount(
            @PathVariable String id) {

        service.deleteAccount(id);
        return ResponseEntity.noContent().build();
    }
}

