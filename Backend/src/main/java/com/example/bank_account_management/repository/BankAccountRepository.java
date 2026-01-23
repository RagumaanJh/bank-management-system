package com.example.bank_account_management.repository;



import com.example.bank_account_management.model.BankAccount;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface BankAccountRepository
        extends MongoRepository<BankAccount, String> {
}
