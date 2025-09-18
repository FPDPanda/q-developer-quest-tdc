import { test, expect } from '@playwright/test';

test.describe('Jogo de Damas', () => {
  test('deve carregar a página inicial corretamente', async ({ page }) => {
    await page.goto('/');
    
    await expect(page).toHaveTitle('Jogo de Damas');
    await expect(page.locator('h1')).toHaveText('Jogo de Damas');
    await expect(page.locator('#current-player')).toContainText('Vermelho');
  });

  test('deve exibir o tabuleiro com 64 casas', async ({ page }) => {
    await page.goto('/');
    
    const squares = page.locator('.square');
    await expect(squares).toHaveCount(64);
  });

  test('deve ter peças vermelhas e pretas nas posições iniciais', async ({ page }) => {
    await page.goto('/');
    
    const redPieces = page.locator('.piece.red');
    const blackPieces = page.locator('.piece.black');
    
    await expect(redPieces).toHaveCount(12);
    await expect(blackPieces).toHaveCount(12);
  });

  test('deve permitir selecionar uma peça preta', async ({ page }) => {
    await page.goto('/');
    
    // Aguardar a IA fazer o primeiro movimento
    await page.waitForTimeout(1500);
    
    // Encontrar uma peça preta e clicar
    const blackPiece = page.locator('.piece.black').first();
    const parentSquare = blackPiece.locator('..');
    
    await parentSquare.click();
    
    // Verificar se a casa foi selecionada
    await expect(parentSquare).toHaveClass(/selected/);
  });

  test('deve executar um movimento válido', async ({ page }) => {
    await page.goto('/');
    
    // Aguardar a IA fazer o primeiro movimento
    await page.waitForTimeout(1500);
    
    // Selecionar uma peça preta
    const blackPiece = page.locator('.piece.black').first();
    const parentSquare = blackPiece.locator('..');
    
    await parentSquare.click();
    
    // Clicar em um movimento possível
    const possibleMove = page.locator('.possible-move').first();
    await possibleMove.click();
    
    // Verificar se o turno mudou para vermelho
    await expect(page.locator('#current-player')).toContainText('Vermelho');
  });

  test('deve reiniciar o jogo ao clicar no botão reset', async ({ page }) => {
    await page.goto('/');
    
    // Aguardar um pouco para o jogo carregar
    await page.waitForTimeout(500);
    
    // Clicar no botão reset
    await page.locator('#reset-btn').click();
    
    // Verificar se voltou ao estado inicial
    await expect(page.locator('#current-player')).toContainText('Vermelho');
    
    const redPieces = page.locator('.piece.red');
    const blackPieces = page.locator('.piece.black');
    
    await expect(redPieces).toHaveCount(12);
    await expect(blackPieces).toHaveCount(12);
  });

  test('deve alternar entre jogadores após cada movimento', async ({ page }) => {
    await page.goto('/');
    
    // Verificar jogador inicial
    await expect(page.locator('#current-player')).toContainText('Vermelho');
    
    // Aguardar a IA fazer movimento
    await page.waitForTimeout(1500);
    
    // Verificar se mudou para preto
    await expect(page.locator('#current-player')).toContainText('Preto');
  });

  test('deve ter responsividade básica', async ({ page }) => {
    await page.goto('/');
    
    // Testar em viewport mobile
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Verificar se o tabuleiro ainda é visível
    const board = page.locator('#board');
    await expect(board).toBeVisible();
    
    // Verificar se as peças ainda são clicáveis
    const squares = page.locator('.square');
    await expect(squares.first()).toBeVisible();
  });
});