package com.financecontrol.model;

import jakarta.persistence.Entity;

@Entity
public class Cliente extends Usuario {
    public Cliente() {}
    public Cliente(String nome, String email, String senha) {
        super(nome, email, senha);
    }
}
