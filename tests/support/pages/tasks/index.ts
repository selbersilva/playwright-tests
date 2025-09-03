import { Locator, Page, expect } from '@playwright/test'
import { TaskModel } from '../../../fixtures/tasks.model'
/**import o objeto Page do Playwright (Page representa uma aba/janela do navegador)
// import o objeto TaskModal (TaskModel que no meu projeto que é a massa)
// importações do Playwright e do modelo da massa de dados
 * Page Object que encapsula interações com a página de Tarefas.
 * Mantém os testes limpos: os testes chamam métodos desta classe,
 * sem precisar manipular seletores diretamente.
 */

// propriedades da classe - export class TasksPage 
export class TasksPage {
// exporta para usar na camada de teste.

    // Representa a aba aberta no navegador.
    readonly page: Page
    // readonly é uma propriedade de leitura,o nome da propriedade é pege,
    // não torna o objeto imutável, apenas impede reatribuição da propriedade.
    // tipo de dado dela é Page que uma página do playwright.

    readonly inputTaskName: Locator
    // Localizador do campo de input para criar tarefa.

    // função que vai ser executada toda vez que ativar a classe
    constructor(page: Page) {
        // Atribuição permitida no construtor mesmo sendo readonly.
        // Chama a propriedade page do tipo Page

        this.page = page
        // Localiza o input pelo seletor CSS.
        // Através do this ele chama a propriedade (readonly page) 
        // e esse construtor recebe o argumento (constructor page) com contexto Page que vem lá text
        // para passar o contexto para classe através das funções, manipular os elemntos dentro do navegador

        this.inputTaskName = page.locator('input[class*=InputNewTask]')

    }
    // função go é função de ação
    // encapsulamento do navegador
    async go() {
        //Navega até a aplicação
        await this.page.goto('http://localhost:3000')
        
        // goto() -> abre a página no navegador.
    }

    // encapsulamento do massa, ou seja o texto
    // função create é função de ação vai receber a massa (task: TaskModal) como argumento
    async create(task: TaskModel) {  
        // função que tem resposabilidade de criar uma tarefa - Preenche o campo com o nome da tarefa
        await this.inputTaskName.fill(task.name)
        // fill() -> preenche o campo com o mesmo nome da tarefa já existente
        await this.page.click('css=button >> text=Create')
         // Clica no botão Create
    }
    /** TaskModel: interface em TypeScript > Estrutura/molde (não tem valor, só define formato).
* task: objeto > que guarda dados reais de uma tarefa;
* um valor que segue o molde da interface (ex.: { name: 'Comprar ketchup', is_done: false }).
* nome: é como string
* is_done: boolean > acessa só o false ou true.
* task.name: propriedade > acessa só a propriedade name do objeto task, ou seja, 'Comprar ketchup'
* taskName: é um nome de variável qualquer, que você usou antes para guardar só o título da tarefa, ou seja, 'Comprar ketchup'. 
* 
* "css=" -> especifica que o seletor usado será do tipo CSS.
* ">>" -> operador de combinação de seletores do Playwright.
* Exemplo: "css=button >> text=Create" significa "encontre um <button>
* que contenha o texto 'Create' dentro dele".
*/
    // função toggle é função de ação - Quarto caso de teste
    async toggle(taskName: string) {
        // Localiza o botão Toggle associado ao nome da tarefa
        const target = this.page.locator(`xpath=//p[text()="${taskName}"]/..//button[contains(@class, "Toggle")]`)
        await target.click()
    }
      // função remove é função de ação  - Quinto caso de teste
    async remove(taskName: string) {
        // Localiza o botão Delete associado ao nome da tarefa
        const target = this.page.locator(`//p[text()="${taskName}"]/..//button[contains(@class, "Delete")]`)
        await target.click()
    }
  
    // encapsulamento do cadrastro  Função shoulHaveText é função de validação -Terceiro caso de teste
    async shouldHaveText(taskName: string) {
        // Valida que a tarefa foi exibida na lista
        const target = this.page.locator(`css=.task-item p >> text=${taskName}`)
        // ` ` (crase) -> template string (permite interpolar variáveis dentro da string).
        // ${ } -> interpolação, insere o valor da variável taskName no seletor.
        // Aqui busca um <p> dentro de ".task-item" que contenha o texto da tarefa criada.

        await expect(target).toBeVisible()
        // expect(...).toBeVisible() -> valida que o elemento existe e está visível na tela.
    }

    //Quinto caso de teste
    async shouldNotExist(taskName: string) {
        // Valida que a tarefa não está mais na lista
        const target = this.page.locator(`css=.task-item p >> text=${taskName}`)
        await expect(target).not.toBeVisible()

    }

    //Segundo caso de teste
    // encapsulamento da duplicidade  Função alertHaveText é função de validação
    async alertHaveText(text: string) {
        // Valida o texto exibido no modal de erro (SweetAlert2)
        const target = this.page.locator(`div[class*=swal2-html-container]`)
        // swal2-html-container -> é o container usado pelo SweetAlert2 (lib de modais).

        await expect(target).toHaveText(text)
        // toHaveText -> valida que o elemento contém exatamente o texto esperado com a msg de alerta.
        // Aqui garante que a aplicação exibiu a mensagem de erro de duplicidade.
    }

    //Função shoulBeDone é função de validação. - Quarto caso de teste
    async shouldBeDone(taskName: string) {
        // Valida que a tarefa foi riscada (concluída)
        const target = this.page.getByText(taskName)
        await expect(target).toHaveCSS('text-decoration-line', 'line-through')
    }

}
