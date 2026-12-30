import { autor } from "../models/Autor.js";
// LEMBRAR: Apenas export default (exportando apenas UMA coisa) podem ser importados sem o uso dos colchetes. No caso daqui, como no arquivo que está exportando está sendo feita mais de uma exportação e desse jeito é necessário passar colchetes para exportar, para importar (mesmo que na importação seja apenas um) também será necessário o uso dos colchetes.
// OU SEJA: Se o for um EXPORT COMUM (NÃO DEFAULT) COM MAIS DE UMA EXPORTAÇÃO, SERÁ NECESSÁRIO COLOCAR COLCHETES TANTO NA EXPORTAÇÃO QUANTO NA IMPORTAÇÃO, MESMO QUE NA IMPORTAÇÃO SEJA IMPORTADO APENAS UM MÓDULO.

class AutorController {

    // GETS
    static async listarAutores(req, res) {
        try {
            const autoresLista = await autor.find({});
            res.status(200).json(autoresLista);
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Falha na requisição` })
        };
    };

    static async listaAutorPorId(req, res) {
        try {
            const autorEncontrado = await autor.findById(req.params.id)
            res.status(200).json(autorEncontrado)
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Falha na requisiçao.` })
        };
    };

    // POSTS
    static async criaAutor(req, res) {
        try {
            const autorCriado = await autor.create(req.body);
            res.status(200).json({ message: 'Autor criado.', novoAutor: autorCriado })
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Falha na criação.` })
        };
    };

    // PUTS
    static async atualizaAutor(req, res) {
        try {
            await autor.findByIdAndUpdate(req.params.id, req.body);
            res.status(200).json({ message: 'Autor atualizado.' })
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Falha na atualização` })
        };
    };

    // DELETES
    static async deletaAutor(req, res) {
        try {
            await autor.findByIdAndDelete(req.params.id);
            res.status(200).json({ message: 'Autor deletado.' })
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Falha na remoção.`})
        };
    };
};


export default AutorController;