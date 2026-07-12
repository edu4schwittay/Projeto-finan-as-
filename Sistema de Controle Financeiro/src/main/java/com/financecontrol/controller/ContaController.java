package com.financecontrol.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.financecontrol.model.Conta;
import com.financecontrol.service.ContaService;

@RestController
@RequestMapping("/contas")
@CrossOrigin
public class ContaController {
    private final ContaService service;
    public ContaController(ContaService service) { this.service = service; }

    @PostMapping public Conta criar(@RequestBody Conta c) { return service.criar(c); }
    @GetMapping public List<Conta> listar() { return service.listar(); }
    @PutMapping("/{id}") public Conta atualizar(@PathVariable Long id, @RequestBody Conta c) { return service.atualizar(id, c); }
    @DeleteMapping("/{id}") public void excluir(@PathVariable Long id) { service.excluir(id); }
}
