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

    @Mock
    private SequenceGeneratorService sequenceGeneratorService;

    @InjectMocks
    private BankAccountService service;

    @Test
    void createAccount_shouldSave_whenBalanceIsValid() {
        BankAccount account = new BankAccount();
        account.setCustomerName("Ravi");
        account.setBalance(5000);
        account.setMaxLimit(10000);

        when(sequenceGeneratorService.generateSequence("bank_account_seq"))
                .thenReturn(1L);

        when(repository.save(any(BankAccount.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        BankAccount result = service.createAccount(account);

        assertNotNull(result);
        assertEquals(5000, result.getBalance());
        assertEquals("SBIN000001", result.getAccountNumber());

        verify(repository, times(1)).save(any(BankAccount.class));
    }

    @Test
    void createAccount_shouldThrowException_whenBalanceIsNegative() {
        BankAccount account = new BankAccount();
        account.setBalance(-100);
        account.setMaxLimit(1000);

        assertThrows(IllegalArgumentException.class, () ->
                service.createAccount(account));
    }

    @Test
    void createAccount_shouldThrowException_whenBalanceExceedsLimit() {
        BankAccount account = new BankAccount();
        account.setBalance(6000);
        account.setMaxLimit(5000);

        assertThrows(IllegalArgumentException.class, () ->
                service.createAccount(account));
    }

    @Test
    void updateAccount_shouldUpdate_whenDataIsValid() {
        BankAccount existing = new BankAccount();
        existing.setBalance(3000);
        existing.setMaxLimit(10000);

        BankAccount updated = new BankAccount();
        updated.setCustomerName("Ravi");
        updated.setBalance(4000);
        updated.setMaxLimit(10000);

        when(repository.findById("1"))
                .thenReturn(Optional.of(existing));

        when(repository.save(any(BankAccount.class)))
                .thenReturn(existing);

        BankAccount result = service.updateAccount("1", updated);

        assertEquals(4000, result.getBalance());
        verify(repository).save(existing);
    }

    @Test
    void updateAccount_shouldThrowException_whenBalanceIsNegative() {
        BankAccount existing = new BankAccount();
        existing.setBalance(3000);
        existing.setMaxLimit(5000);

        BankAccount updated = new BankAccount();
        updated.setBalance(-50);
        updated.setMaxLimit(5000);

        when(repository.findById("1"))
                .thenReturn(Optional.of(existing));

        assertThrows(IllegalArgumentException.class, () ->
                service.updateAccount("1", updated));
    }

    @Test
    void deleteAccount_shouldCallRepository() {
        service.deleteAccount("1");
        verify(repository, times(1)).deleteById("1");
    }
}
