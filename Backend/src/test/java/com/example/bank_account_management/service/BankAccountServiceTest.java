package com.example.bank_account_management.service;


import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.Optional;

import com.example.bank_account_management.model.BankAccount;
import com.example.bank_account_management.repository.BankAccountRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;



@ExtendWith(MockitoExtension.class)
class BankAccountServiceTest {

    @Mock
    private BankAccountRepository repository;

    @InjectMocks
    private BankAccountService service;

    @Test
    void createAccount_shouldSave_whenBalanceIsPositive() {
        BankAccount account =
                new BankAccount("ACC1001", "Ravi", 5000);

        when(repository.save(any(BankAccount.class)))
                .thenReturn(account);

        BankAccount result = service.createAccount(account);

        assertNotNull(result);
        assertEquals(5000, result.getBalance());
        verify(repository, times(1)).save(account);
    }

    @Test
    void createAccount_shouldThrowException_whenBalanceIsNegative() {
        BankAccount account =
                new BankAccount("ACC1002", "Ravi", -100);

        assertThrows(IllegalArgumentException.class, () ->
                service.createAccount(account));
    }

    @Test
    void updateAccount_shouldUpdate_whenBalanceIsValid() {
        BankAccount existing =
                new BankAccount("ACC1001", "Ravi", 3000);

        when(repository.findById("1"))
                .thenReturn(Optional.of(existing));

        when(repository.save(any(BankAccount.class)))
                .thenReturn(existing);

        BankAccount updated =
                new BankAccount("ACC1001", "Ravi", 4000);

        BankAccount result =
                service.updateAccount("1", updated);

        assertEquals(4000, result.getBalance());
        verify(repository).save(existing);
    }

    @Test
    void updateAccount_shouldThrowException_whenBalanceIsNegative() {
        BankAccount existing =
                new BankAccount("ACC1001", "Ravi", 3000);

        when(repository.findById("1"))
                .thenReturn(Optional.of(existing));

        BankAccount updated =
                new BankAccount("ACC1001", "Ravi", -50);

        assertThrows(IllegalArgumentException.class, () ->
                service.updateAccount("1", updated));
    }

    @Test
    void deleteAccount_shouldCallRepository() {
        service.deleteAccount("1");
        verify(repository, times(1)).deleteById("1");
    }
}