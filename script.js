class CheckersGame {
    constructor() {
        this.board = [];
        this.currentPlayer = 'red';
        this.selectedSquare = null;
        this.possibleMoves = [];
        this.isAIPlayer = { red: true, black: false };
        this.initBoard();
        this.renderBoard();
        this.setupEventListeners();
        
        if (this.isAIPlayer[this.currentPlayer]) {
            setTimeout(() => this.makeAIMove(), 1000);
        }
    }

    initBoard() {
        this.board = Array(8).fill().map(() => Array(8).fill(null));
        
        // Colocar peças vermelhas (jogador 1)
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 8; col++) {
                if ((row + col) % 2 === 1) {
                    this.board[row][col] = { player: 'red', king: false };
                }
            }
        }
        
        // Colocar peças pretas (jogador 2)
        for (let row = 5; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                if ((row + col) % 2 === 1) {
                    this.board[row][col] = { player: 'black', king: false };
                }
            }
        }
    }

    renderBoard() {
        const boardElement = document.getElementById('board');
        boardElement.innerHTML = '';

        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const square = document.createElement('div');
                square.className = `square ${(row + col) % 2 === 0 ? 'light' : 'dark'}`;
                square.dataset.row = row;
                square.dataset.col = col;

                if (this.selectedSquare && this.selectedSquare.row === row && this.selectedSquare.col === col) {
                    square.classList.add('selected');
                }

                if (this.possibleMoves.some(move => move.row === row && move.col === col)) {
                    square.classList.add('possible-move');
                }

                const piece = this.board[row][col];
                if (piece) {
                    const pieceElement = document.createElement('div');
                    pieceElement.className = `piece ${piece.player} ${piece.king ? 'king' : ''}`;
                    square.appendChild(pieceElement);
                }

                square.addEventListener('click', () => this.handleSquareClick(row, col));
                boardElement.appendChild(square);
            }
        }
    }

    handleSquareClick(row, col) {
        if (this.isAIPlayer[this.currentPlayer]) return;
        
        const piece = this.board[row][col];

        if (this.selectedSquare) {
            const moveIndex = this.possibleMoves.findIndex(move => move.row === row && move.col === col);
            
            if (moveIndex !== -1) {
                const moveData = this.possibleMoves[moveIndex];
                this.makeMove(this.selectedSquare, { row, col }, moveData);
                
                if (moveData.type === 'capture') {
                    // Verificar se há mais capturas possíveis
                    const additionalCaptures = this.getPossibleMoves(row, col).filter(move => move.type === 'capture');
                    
                    if (additionalCaptures.length > 0) {
                        // Continuar com a mesma peça para captura múltipla obrigatória
                        this.selectedSquare = { row, col };
                        this.possibleMoves = additionalCaptures;
                        this.renderBoard();
                        return;
                    }
                }
                
                // Após captura(s), turno termina automaticamente
                this.selectedSquare = null;
                this.possibleMoves = [];
                this.switchPlayer();
            } else {
                this.selectedSquare = null;
                this.possibleMoves = [];
            }
        } else if (piece && piece.player === this.currentPlayer) {
            // Verificar se há capturas obrigatórias disponíveis
            const allCaptures = this.getAllPossibleCaptures(this.currentPlayer);
            
            if (allCaptures.length > 0) {
                // Se há capturas disponíveis, só permitir seleção de peças que podem capturar
                const pieceCaptures = this.getPossibleMoves(row, col).filter(move => move.type === 'capture');
                if (pieceCaptures.length > 0) {
                    this.selectedSquare = { row, col };
                    this.possibleMoves = pieceCaptures;
                }
            } else {
                // Se não há capturas, permitir movimentos normais
                this.selectedSquare = { row, col };
                this.possibleMoves = this.getPossibleMoves(row, col);
            }
        }

        this.renderBoard();
        this.updatePlayerTurn();
    }

    getPossibleMoves(row, col) {
        const piece = this.board[row][col];
        const moves = [];
        const directions = piece.king ? 
            [[-1, -1], [-1, 1], [1, -1], [1, 1]] : 
            piece.player === 'red' ? [[1, -1], [1, 1]] : [[-1, -1], [-1, 1]];

        for (const [dRow, dCol] of directions) {
            if (piece.king) {
                // Reis podem se mover múltiplas casas
                for (let distance = 1; distance < 8; distance++) {
                    const newRow = row + (dRow * distance);
                    const newCol = col + (dCol * distance);
                    
                    if (!this.isValidPosition(newRow, newCol)) break;
                    
                    if (this.board[newRow][newCol]) {
                        // Se encontrou uma peça
                        if (this.board[newRow][newCol].player !== piece.player) {
                            // Peça inimiga - verificar se pode capturar
                            const jumpRow = newRow + dRow;
                            const jumpCol = newCol + dCol;
                            
                            if (this.isValidPosition(jumpRow, jumpCol) && !this.board[jumpRow][jumpCol]) {
                                // Reis podem continuar se movendo após captura
                                for (let jumpDistance = 1; jumpDistance < 8; jumpDistance++) {
                                    const finalRow = jumpRow + (dRow * (jumpDistance - 1));
                                    const finalCol = jumpCol + (dCol * (jumpDistance - 1));
                                    
                                    if (!this.isValidPosition(finalRow, finalCol) || this.board[finalRow][finalCol]) break;
                                    
                                    moves.push({
                                        row: finalRow,
                                        col: finalCol,
                                        type: 'capture',
                                        capturedRow: newRow,
                                        capturedCol: newCol
                                    });
                                }
                            }
                        }
                        break; // Para quando encontra qualquer peça
                    } else {
                        // Casa vazia - movimento normal
                        moves.push({ row: newRow, col: newCol, type: 'move' });
                    }
                }
            } else {
                // Peças normais - movimento de uma casa
                const newRow = row + dRow;
                const newCol = col + dCol;

                if (this.isValidPosition(newRow, newCol) && !this.board[newRow][newCol]) {
                    moves.push({ row: newRow, col: newCol, type: 'move' });
                } else if (this.isValidPosition(newRow, newCol) && 
                           this.board[newRow][newCol] && 
                           this.board[newRow][newCol].player !== piece.player) {
                    const jumpRow = newRow + dRow;
                    const jumpCol = newCol + dCol;
                    
                    if (this.isValidPosition(jumpRow, jumpCol) && !this.board[jumpRow][jumpCol]) {
                        moves.push({ 
                            row: jumpRow, 
                            col: jumpCol, 
                            type: 'capture',
                            capturedRow: newRow,
                            capturedCol: newCol
                        });
                    }
                }
            }
        }

        return moves;
    }

    makeMove(from, to, moveData) {
        const piece = this.board[from.row][from.col];
        this.board[to.row][to.col] = piece;
        this.board[from.row][from.col] = null;

        if (moveData.type === 'capture') {
            this.board[moveData.capturedRow][moveData.capturedCol] = null;
        }

        // Promover a rei
        if ((piece.player === 'red' && to.row === 7) || 
            (piece.player === 'black' && to.row === 0)) {
            piece.king = true;
        }
    }

    isValidPosition(row, col) {
        return row >= 0 && row < 8 && col >= 0 && col < 8;
    }

    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'red' ? 'black' : 'red';
        
        if (this.isAIPlayer[this.currentPlayer]) {
            setTimeout(() => this.makeAIMove(), 1000);
        }
    }

    updatePlayerTurn() {
        const playerName = this.currentPlayer === 'red' ? 'Vermelho (IA)' : 'Preto (Você)';
        document.getElementById('current-player').textContent = playerName;
    }

    makeAIMove() {
        // Verificar capturas obrigatórias primeiro
        const allCaptures = this.getAllPossibleCaptures(this.currentPlayer);
        const allMoves = this.getAllPossibleMoves(this.currentPlayer);
        
        if (allMoves.length === 0) return;
        
        // Se há capturas disponíveis, são obrigatórias
        const movesToConsider = allCaptures.length > 0 ? allCaptures : allMoves;
        
        // Escolher movimento aleatório
        const randomMove = movesToConsider[Math.floor(Math.random() * movesToConsider.length)];
        
        this.makeMove(randomMove.from, randomMove.to, randomMove.moveData);
        
        // Verificar capturas múltiplas para IA
        if (randomMove.moveData.type === 'capture') {
            this.renderBoard();
            setTimeout(() => {
                this.continueAICaptures(randomMove.to.row, randomMove.to.col);
            }, 800);
            return;
        }
        
        this.switchPlayer();
        this.renderBoard();
        this.updatePlayerTurn();
    }
    
    continueAICaptures(row, col) {
        const additionalCaptures = this.getPossibleMoves(row, col).filter(move => move.type === 'capture');
        
        if (additionalCaptures.length > 0) {
            setTimeout(() => {
                const nextCapture = additionalCaptures[Math.floor(Math.random() * additionalCaptures.length)];
                this.makeMove({ row, col }, { row: nextCapture.row, col: nextCapture.col }, nextCapture);
                this.renderBoard();
                this.continueAICaptures(nextCapture.row, nextCapture.col);
            }, 800);
        } else {
            this.switchPlayer();
            this.renderBoard();
            this.updatePlayerTurn();
        }
    }
    
    getAllPossibleMoves(player) {
        const moves = [];
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = this.board[row][col];
                if (piece && piece.player === player) {
                    const pieceMoves = this.getPossibleMoves(row, col);
                    for (const move of pieceMoves) {
                        moves.push({
                            from: { row, col },
                            to: { row: move.row, col: move.col },
                            moveData: move
                        });
                    }
                }
            }
        }
        
        return moves;
    }
    
    getAllPossibleCaptures(player) {
        const captures = [];
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = this.board[row][col];
                if (piece && piece.player === player) {
                    const pieceCaptures = this.getPossibleMoves(row, col).filter(move => move.type === 'capture');
                    for (const capture of pieceCaptures) {
                        captures.push({
                            from: { row, col },
                            to: { row: capture.row, col: capture.col },
                            moveData: capture
                        });
                    }
                }
            }
        }
        
        return captures;
    }

    setupEventListeners() {
        document.getElementById('reset-btn').addEventListener('click', () => {
            this.initBoard();
            this.currentPlayer = 'red';
            this.selectedSquare = null;
            this.possibleMoves = [];
            this.renderBoard();
            this.updatePlayerTurn();
            
            if (this.isAIPlayer[this.currentPlayer]) {
                setTimeout(() => this.makeAIMove(), 1000);
            }
        });
    }
}

// Inicializar o jogo
const game = new CheckersGame();