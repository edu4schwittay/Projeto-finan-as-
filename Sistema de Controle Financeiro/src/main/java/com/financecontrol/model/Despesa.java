package com.financecontrol.model;

import jakarta.persistence.Entity;

@Entity
public class Despesa extends Lancamento {
    @Override
    public void aplicarNoSaldo() {
        conta.setSaldo(conta.getSaldo().subtract(valor));
    }
}
