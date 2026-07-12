package com.financecontrol.service;

import org.springframework.stereotype.Service;
import java.util.List;
import com.financecontrol.repository.ContaRepository;
import com.financecontrol.model.Conta;
import com.financecontrol.exception.NegocioException;

@Service
public class ContaService {
    private final ContaRepository repo;

    public ContaService(ContaRepository repo) { this.repo = repo; }

    public Conta criar(Conta c) { return repo.save(c); }
    public List<Conta> listar() { return repo.findAll(); }

    public Conta atualizar(Long id, Conta dados) {
        Conta c = repo.findById(id).orElseThrow(() -> new NegocioException("Conta não encontrada"));
        c.setNome(dados.getNome());
        c.setTipo(dados.getTipo());
        c.setSaldo(dados.getSaldo());
        return repo.save(c);
    }

    public void excluir(Long id) { repo.deleteById(id); }
}
