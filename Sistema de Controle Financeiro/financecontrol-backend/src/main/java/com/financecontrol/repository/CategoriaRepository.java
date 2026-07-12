package com.financecontrol.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.financecontrol.model.Categoria;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {}
