# Calculadora

Uma aplicação web de calculadora responsiva com interface moderna e escura, desenvolvida com JavaScript puro seguindo o padrão MVC (Model-View-Controller).

## Visão Geral

Este projeto é uma calculadora funcional construída com arquitetura MVC, demonstrando boas práticas de organização de código JavaScript com separação de responsabilidades entre componentes.

## Características

- Interface moderna com tema escuro e design responsivo
- Operações matemáticas básicas: adição, subtração, multiplicação e divisão
- Suporte completo a teclado e mouse
- Histórico de operações exibido no display
- Tratamento de erros (divisão por zero)
- Alternância de sinal de números
- Atalhos de teclado integrados
- Display com ajuste automático de tamanho de fonte

## Estrutura do Projeto

```
calculadora/
├── index.html                    # Arquivo HTML principal
├── css/
│   └── style.css               # Estilos da aplicação
├── img/
│   └── calculator.ico          # Ícone da aplicação
└── src/
    ├── lib.js                  # Inicialização e binding de eventos
    ├── controller/
    │   └── CalculatorController.js    # Controlador principal (MVC)
    ├── services/
    │   └── Calculator.js       # Lógica de cálculo (Model)
    ├── views/
    │   └── FormCalcView.js     # Interface de usuário (View)
    └── helpers/
        └── SysUtils.js         # Utilitários do sistema
```
## Funcionalidades

### Operações Matemáticas
- Adição (+)
- Subtração (-)
- Multiplicação (x)
- Divisão (÷)

### Atalhos de Teclado

| Tecla | Função |
|-------|--------|
| 0-9 | Digitar números |
| . ou , | Separador decimal |
| + | Adição |
| - | Subtração |
| * | Multiplicação |
| / | Divisão |
| Enter ou = | Igual (executar cálculo) |
| Esc | Limpar (CE) |
| Backspace | Apagar último dígito |
| F9 | Alternar sinal (+/-) |

### Comportamentos Especiais

- Limite de 20 dígitos por número
- Ajuste automático de tamanho de fonte em números grandes
- Precisão de 12 dígitos significativos
- Substituição automática de pontos por vírgulas no display
- Bloqueio de operador após digitação de novo operador
- Validação contra divisão por zero

## Tecnologias

- HTML5
- CSS3 (Grid, Flexbox, Custom Properties)
- JavaScript ES6+
- Sem dependências externas

## Como Usar

1. Abra o arquivo `index.html` em um navegador moderno
2. Digite números usando o mouse ou teclado
3. Selecione uma operação (+, -, x, ÷)
4. Digite o segundo número
5. Pressione Enter ou clique em = para ver o resultado
6. Use Esc para limpar ou Backspace para apagar

## Tratamento de Erros

- Divisão por zero: Exibe mensagem de erro "Não é possível dividir por zero"
- O display muda de cor para indicar estado de erro
- Resultado é zerado em caso de erro, permitindo nova operação
