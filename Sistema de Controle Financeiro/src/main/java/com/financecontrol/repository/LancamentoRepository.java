package com.financecontrol.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.financecontrol.model.Lancamento;

public interface LancamentoRepository extends JpaRepository<Lancamento, Long> {}
