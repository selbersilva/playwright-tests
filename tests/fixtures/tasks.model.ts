// Interface da tarefa (tipagem) 

// Interface que representa a estrutura de uma Tarefa.
//Usada para tipar os dados enviados e recebidos da API.
export interface TaskModel {
    name: string       // - name: Nome ou título da tarefa (vamos chamar de massa)
    is_done: boolean   // - is_done: status (true = concluída, false = pendente)
}
    // Ao exportar, podemos usar em qualquer lugar do projeto.
    // interface export(envia) da pasta (fixtures  => tasks.model.ts) para aqui ( tests => tasks.spect.ts)