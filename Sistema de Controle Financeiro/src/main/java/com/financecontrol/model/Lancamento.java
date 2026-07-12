package com.financecontrol.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Inheritance(strategy = InheritanceType.JOINED)
public abstract class Lancamento {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    protected Long id;

    protected String descricao;
    protected BigDecimal valor;
    protected LocalDate data;

    @ManyToOne
    protected Conta conta;

    @ManyToOne
    protected Categoria categoria;

    public abstract void aplicarNoSaldo();
}
