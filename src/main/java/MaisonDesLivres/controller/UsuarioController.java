package MaisonDesLivres.controller;

import MaisonDesLivres.model.Usuario;
import MaisonDesLivres.service.UsuarioService;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
public class UsuarioController {

    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @PostMapping("/usuarios")
    public void cadastrar(@RequestBody Usuario usuario) {
        usuarioService.cadastrarUsuario(usuario);
    }

}