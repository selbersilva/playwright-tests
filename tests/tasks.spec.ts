// import de Casos de teste Playwright
import { test, expect } from '@playwright/test'
// import o objeto {test} -> responsável por definir cenários/casos de teste no Playwright.
// import o objeto {expect} -> responsável por fazer validações/asserts dentro do teste.
// import o objeto {APIRequestContext} -> responsável pela API Resquest no Playwright.

import { TaskModel } from './fixtures/tasks.model'  //TaskModel interface TS da massa.
// interface import(recebe) da pasta (fixtures  => tasks.model.ts) para aqui ( tests => tasks.spect.ts)

import { deleteTaskByHelper, postTask } from './support/helpers'
// interface import(recebe) da pasta (support  => helpers.ts) para aqui ( tests => tasks.spect.ts)

import { TasksPage } from './support/pages/tasks' //TaskPage variável do navegador.
// interface import(recebe) da pasta (support  => pages => tasks => index.ts) 
// para aqui ( tests => tasks.spect.ts)

import data from './fixtures/tasks.json'
import { request } from 'http'
// interface import(recebe) da pasta (fixtures => tasks.json) 

/** Primeiro caso de teste - Gerkin  estilo BDD
* DADO que eu tenho uma nova tarefa
* E que estou na página de cadastro
* QUANDO faço o cadastro dessa tarefa
* ENTÃO essa tarefa deve ser exibida na lista
*/

// Primeiro caso de teste
 // Instância o helper de API (request)
test.describe('Cadastro', () => {
    test('Deve poder cadastrar uma nova tarefa', async ({ page, request }) => {

        // Externalizando a massa no  arquivo tasks.json
        const task = data.success as TaskModel

        // Limpa estado anterior (encapsulado no helper)
        await deleteTaskByHelper(request, task.name)
        // (request, task.name) argumento da terefa.
        // Remove tarefa existente, garantindo ambiente limpo.

        //Está representado por class no index.ts
        //Intância da class do navegador
        const tasksPage: TasksPage = new TasksPage(page)
        await tasksPage.go()  //função que acessa navegador
        await tasksPage.create(task) //função que cadrastra class
        // através da função create que é classe TaskPage, criei o encapsulamento,essa funcionalidade
        // que é responsável de preencher e clicar no botão (.task-item p) para cadastrar.

        await tasksPage.shouldHaveText(task.name)

    })
    // Segundo caso de teste
    test('Não deve permitir tarefa em duplicidade', async ({ page, request }) => {
        // test.only -> executa apenas esse teste, ignorando os outros.

        // Externalizando a massa no  arquivo tasks.json
        const task = data.duplicate as TaskModel
        await deleteTaskByHelper(request, task.name)
        // (request, task.name) argumento da terefa.
        // Remove tarefa existente, garantindo ambiente limpo.

        await postTask(request, task)  // Encapsolamento do POST
        // (request, task) argumento da terefa.
        // Garantir a duplicidade da tarefa

        //Está representado por class no index.ts
        //Intância da class do navegador
        const tasksPage: TasksPage = new TasksPage(page)
        await tasksPage.go()  //navegador
        await tasksPage.create(task) //class
        // através da função create que é classe Taskpage, criei o encapsulamento,essa funcionalidade
        // que é responsável de preencher e clicar no botão (.task-item p) para cadastrar.

        await tasksPage.alertHaveText('Task already exists!')
        // encasulamento da duplicidade
    })
    // Terceiro caso de teste
    //Reuso do código, quando não consegue pegar p Xpath e o campo é obrigatório
    // Quando não é  HTML a palavra (required=) é definida no código da inspeção, não tem como inspecionar o elemento
    // (<input placeholder="Add a new Task" type="text" id="newTask" required="" class="_listInputNewTask_1y0mp_21" value="">)
    test('Campo obrigatório', async ({ page }) => {

        // Externalizando a massa no  arquivo tasks.json
        const task = data.required as TaskModel
        const tasksPage: TasksPage = new TasksPage(page)

        await tasksPage.go()  //navegador
        await tasksPage.create(task) //class

        const validationMessage = await tasksPage.inputTaskName.evaluate(e => (e as HTMLInputElement).validationMessage)
        expect(validationMessage).toEqual('This is a required field')

    })
})

   // Quarto caso de teste
test.describe('Atualização', () => {
    test('Deve concluir uma tarefa', async ({ page, request }) => {
        const task = data.update as TaskModel

        await deleteTaskByHelper(request, task.name)
        await postTask(request, task)

        const tasksPage: TasksPage = new TasksPage(page)
        await tasksPage.go()
        await tasksPage.toggle(task.name)
        await tasksPage.shouldBeDone(task.name)
    })
})

   // Quinto caso de teste
test.describe('Exclusão', () => {
    test('deve excluir uma tarefa', async ({ page, request}) => {
        const task = data.delete as TaskModel

        await deleteTaskByHelper(request, task.name)
        await postTask(request, task)

        const tasksPage: TasksPage = new TasksPage(page)
        await tasksPage.go()
        await tasksPage.remove(task.name)
        await tasksPage.shouldNotExist(task.name)

    })

})