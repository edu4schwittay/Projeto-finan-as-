package com.financecontrol.model;

import jakarta.persistence.Entity;

@Entity
public class Receita extends Lancamento {
    @Override
    public void aplicarNoSaldo() {
        conta.setSaldo(conta.getSaldo().add(valor));
    }
}
