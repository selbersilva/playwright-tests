//Encapsulamento de chamadas HTTP
import { expect, APIRequestContext } from '@playwright/test'
// Interface que define a estrutura (modelagem) dos dados de uma tarefa.

//Classe de utilitários para interagir com a API de tarefas.
import { TaskModel } from '../fixtures/tasks.model'
// interface import(recebe) nessa pasta (fixtures  => tasks.model.ts)

// Encapsula as chamadas HTTP (DELETE) (deleteTaskByHelper) Apaga uma tarefa pelo nome usando o endpoint de helper. 
// delete: mantendo os testes mais limpos e legíveis. -  tasks: é nome da constante 
// By: pelo   Helper: Remove uma tarefa pelo nome usando o endpoint de helper.
export async function deleteTaskByHelper(request: APIRequestContext, taskName: string) {  // Bloco da função 
    // interface export(envia) daqui da pasta (support  => helpers.ts) para a pasta ( tests => tasks.spect.ts)

    await request.delete('http://localhost:3333/helper/tasks/' + taskName)
}   // taskName o nome da terefa dentro uma string e concatenado + taskName 
    // function - responsável por excluir uma tarefa pelo nome  (função assicroma async function)
    
    // interface export(envia) daqui da pasta (support  => helpers.ts) para a pasta ( tests => tasks.spect.ts)
export async function postTask(request: APIRequestContext, task: TaskModel) {
    // function recebe o nome de postTask, a request(argumento) o mesmo já existente, 
    // task; é o outro argumento, TaskModel é a  modelagem da interface 


    const newTask = await request.post('http://localhost:3333/tasks', { data: task })
    // request.post -> envia um POST para a API, criando a tarefa. 
    // { data: task } -> corpo da requisição no formato JSON. 

    expect(newTask.ok()).toBeTruthy()
    // ok() -> retorna true se a resposta HTTP foi 200–299. 
    // toBeTruthy() -> valida que o valor é "verdadeiro" (não null, undefined, 0, false...). 
    // Aqui garante que a API respondeu com sucesso na criação da tarefa. 
}   
