package com.financecontrol.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.financecontrol.model.Conta;

public interface ContaRepository extends JpaRepository<Conta, Long> {}
