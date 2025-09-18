![Jogo de Damas](image.png)
# Jogo de Damas

Um jogo de damas interativo desenvolvido em JavaScript puro com interface web responsiva e IA integrada.

## 🎮 Características

- **Interface moderna**: Design responsivo com CSS Grid
- **IA integrada**: Jogador vermelho controlado por IA com movimentos aleatórios
- **Regras completas**: Implementação das regras oficiais de damas
- **Capturas múltiplas**: Suporte a capturas obrigatórias em sequência
- **Promoção a rei**: Peças promovidas ganham movimento em todas as direções
- **Servidor local**: Servidor Python integrado para desenvolvimento

## 🚀 Como executar

### Pré-requisitos
- Python 3.x instalado
- Node.js (para testes E2E)

### Execução
```bash
python3 server.py
```

O jogo abrirá automaticamente no navegador em `http://localhost:8000`

### Testes E2E
```bash
# Instalar dependências
npm install

# Executar testes
npm run test:e2e

# Executar testes com interface
npm run test:e2e:ui
```

## 📁 Estrutura do projeto

```
jogo-damas/
├── index.html         # Estrutura HTML principal
├── style.css          # Estilos e layout responsivo
├── script.js          # Lógica do jogo e IA
├── server.py          # Servidor HTTP local
├── cloudformation.yaml # Template AWS CloudFormation
├── deploy.sh          # Script de deploy automatizado
├── tests/             # Testes end-to-end
├── assets/            # Diagramas e recursos
└── README.md          # Documentação
```

## 🎯 Como jogar

1. **Você joga com as peças pretas** (parte inferior do tabuleiro)
2. **IA joga com as peças vermelhas** (parte superior do tabuleiro)
3. Clique em uma peça para selecioná-la
4. Clique em uma casa destacada em verde para mover
5. **Capturas são obrigatórias** quando disponíveis
6. Peças que chegam ao final do tabuleiro viram reis (♔)

## 🏗️ Arquitetura da solução

![Arquitetura AWS](assets/arquitetura-aws.drawio)

O diagrama acima mostra as três opções de arquitetura recomendadas para hospedar o jogo na AWS.

## ☁️ Estimativa de custos para hospedagem na AWS

### Opção 1: Amazon S3 + CloudFront (Recomendada)
**Ideal para**: Site estático simples

| Serviço | Especificação | Custo mensal estimado |
|---------|---------------|----------------------|
| **S3 Standard** | 1 GB armazenamento | $0,023 |
| **S3 Requests** | 10.000 GET requests | $0,004 |
| **CloudFront** | 10 GB transferência | $0,85 |
| **Route 53** | Zona hospedada (opcional) | $0,50 |
| **Total** | | **~$1,38/mês** |

### Opção 2: AWS Amplify Hosting
**Ideal para**: Deploy automatizado com CI/CD

| Serviço | Especificação | Custo mensal estimado |
|---------|---------------|----------------------|
| **Amplify Hosting** | 5 GB armazenamento | $0,115 |
| **Build minutes** | 100 min/mês (4 vCPU, 7GB) | $1,00 |
| **Data transfer** | 15 GB/mês | $2,25 |
| **Total** | | **~$3,37/mês** |

### Opção 3: EC2 + Application Load Balancer
**Ideal para**: Maior controle e escalabilidade

| Serviço | Especificação | Custo mensal estimado |
|---------|---------------|----------------------|
| **EC2 t3.micro** | 1 instância Linux (744h/mês) | $7,74 |
| **EBS gp3** | 8 GB | $0,80 |
| **Application Load Balancer** | 1 ALB (744h/mês) | $16,74 |
| **Data transfer** | 1 GB/mês | $0,09 |
| **Total** | | **~$25,37/mês** |

## 💡 Recomendação de arquitetura

### Para desenvolvimento/demonstração:
- **AWS Amplify** (gratuito por 12 meses)
- Deploy direto do repositório Git
- HTTPS automático
- CDN global incluído

### Para produção com baixo tráfego:
- **S3 + CloudFront**
- Custo mínimo (~$1,37/mês)
- Alta disponibilidade
- Performance global

### Deploy automatizado com CloudFormation:

```bash
# Deploy completo (S3 + CloudFront)
./deploy.sh

# Ou manualmente:
aws cloudformation deploy \
    --template-file cloudformation.yaml \
    --stack-name jogo-damas-stack \
    --region us-east-1
```

## 🔧 Melhorias futuras

- [ ] Multiplayer online com WebSockets
- [ ] IA com diferentes níveis de dificuldade
- [ ] Sistema de pontuação e ranking
- [ ] Temas visuais personalizáveis
- [ ] Histórico de partidas
- [ ] Modo espectador

## 📊 Monitoramento de custos

Para acompanhar os custos reais:
1. Configure **AWS Cost Explorer**
2. Ative **AWS Budgets** com alertas
3. Use **AWS Cost Anomaly Detection**
4. Monitore via **CloudWatch Metrics**

## 🤖 Configuração Amazon Q

O projeto está configurado para uso com Amazon Q Developer:

- **Regras do projeto**: `.amazonq/rules/` contém contexto e padrões
- **Configuração**: `.amazonq/config.json` define preferências
- **Contexto automático**: Regras carregadas em cada interação
- **Otimização AWS**: Preferências para serviços de baixo custo
- **AWS Pricing MCP**: Servidor configurado para consultas de preços em tempo real

### MCP Servers Configurados
- **CloudFormation**: `awslabs.cfn-mcp-server` - Gerenciamento de recursos AWS
- **AWS Pricing**: `awslabs.aws-pricing-mcp-server` - Consultas de preços em tempo real

### Uso no IDE
```bash
# Referenciar arquivos específicos
@script.js

# Incluir pasta completa
@tests

# Usar contexto do workspace
@workspace

# Consultar preços AWS via MCP
# Exemplo: "Qual o preço do S3 Standard na região us-east-1?"
```

## 📝 Histórico de desenvolvimento

### Prompts utilizados na criação do projeto:

1. **Criação inicial do jogo**
   ```
   Crie um jogo de damas completo em JavaScript com HTML e CSS
   ```

2. **Implementação da IA**
   ```
   Adicione uma IA simples que jogue automaticamente com as peças vermelhas
   ```

3. **Melhorias nas regras**
   ```
   Implemente as regras completas de damas: capturas obrigatórias, promoção a rei, capturas múltiplas
   ```

4. **Servidor local**
   ```
   Crie um servidor Python simples para servir os arquivos do jogo
   ```

5. **Documentação e custos**
   ```
   crie um README.md atualizado com estimativa de custo da solução
   ```

6. **Diagrama de arquitetura**
   ```
   Crie um drawio da solução e adicione no projeto dentro de assets
   ```

7. **Testes automatizados**
   ```
   adicione um teste e2e para o projeto
   ```

8. **Documentação final**
   ```
   crie uma seção no README.md com todos os prompts utilizados na criação do jogo das damas
   ```

9. **Configuração Amazon Q**
   ```
   Configure o Amazon q para o repo
   ```

### Evolução do projeto:
- ✅ Interface básica do jogo
- ✅ Lógica de movimentação
- ✅ IA com movimentos aleatórios
- ✅ Regras completas de damas
- ✅ Servidor local para desenvolvimento
- ✅ Estimativa de custos AWS
- ✅ Diagrama de arquitetura
- ✅ Testes end-to-end
- ✅ Configuração Amazon Q
- ✅ Documentação completa

---

**Nota**: Os custos são estimativas baseadas na região us-east-1 e podem variar conforme o uso real e região escolhida. Para estimativas precisas, use a [Calculadora de Preços AWS](https://calculator.aws).