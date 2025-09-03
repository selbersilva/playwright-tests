import { test, expect } from '@playwright/test'
// importa o objeto {test} que é responsável por definir os casos de testes ou funções de teste 
// importa o objeto {expect} que é resposável pelas validações.

// asyns Assícrona tem ser declarativo.
// para aguardar até que goto seja executado usa o await, 
//é fundamental para aguardar qua seja executado e concluido cada step, é obrigatório.
test('webapp deve estar online', async ({ page }) => {
    await page.goto('http:localhost:3000') //URL
    await expect(page).toHaveTitle('Gerencie suas tarefas com Mark L') // Valida título
    await page.waitForTimeout(3000) //Aguarda carregar o navegador
});







