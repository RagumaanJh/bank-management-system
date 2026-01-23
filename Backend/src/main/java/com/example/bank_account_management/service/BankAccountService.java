package com.example.bank_account_management.service;


import com.example.bank_account_management.exception.ResourceNotFoundException;
import com.example.bank_account_management.model.BankAccount;
import com.example.bank_account_management.repository.BankAccountRepository;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import org.slf4j.Logger;
import java.util.List;


@Service
public class BankAccountService {

    private static final Logger logger =
            LoggerFactory.getLogger(BankAccountService.class);

    private final BankAccountRepository repository;


    public BankAccountService(BankAccountRepository repository) {
        this.repository = repository;
    }


    public BankAccount createAccount(BankAccount account) {

        if (account.getBalance() > account.getMaxLimit()) {
            throw new IllegalArgumentException("Balance exceeds allowed limit");
        }
        if (account.getBalance() < 0) {
            logger.error("Negative balance attempt while creating account");
            throw new IllegalArgumentException("Balance cannot be negative");
        }

        BankAccount saved = repository.save(account);
        logger.info("Account created with account number: {}",
                saved.getAccountNumber());
        return saved;

    }




    public List<BankAccount> getAllAccounts() {
        return repository.findAll();
    }


    public BankAccount getAccountById(String id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Account not found"));
    }


    public BankAccount updateAccount(String id, BankAccount updated) {
        BankAccount existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Account not found"));

        double newBalance = updated.getBalance();
        double newMaxLimit = updated.getMaxLimit();

        if (newBalance < 0) {
            throw new IllegalArgumentException("Balance cannot be negative");
        }

        if (newMaxLimit < 0) {
            throw new IllegalArgumentException("Max limit cannot be negative");
        }

        if (newMaxLimit < newBalance) {
            throw new IllegalArgumentException(
                    "Max limit cannot be less than current balance"
            );
        }


        existing.setCustomerName(updated.getCustomerName());
        existing.setBalance(newBalance);
        existing.setMaxLimit(newMaxLimit);

        return repository.save(existing);
    }

    // DELETE
    public void deleteAccount(String id) {
        repository.deleteById(id);
    }
}
