## BLOCO 4 — ARRAYS E MATRIZES (~25 min)

---

## SLIDE 19 — Transição (1 min)

"Último bloco: arrays e matrizes. Até agora vocês guardavam um valor por variável. E se precisarem guardar 100 notas? 100 variáveis? Não dá. Array resolve isso."

---

## SLIDE 20 — O que é um array (5 min)

Digitar junto:

```c
int notas[5] = {8, 7, 9, 6, 10};
printf("%d\n", notas[0]); // 8
printf("%d\n", notas[4]); // 10
```

"Array é uma sequência de valores do mesmo tipo. O [5] diz quantos elementos cabem. Pra acessar, usa o índice entre colchetes."

"ÍNDICE COMEÇA EM ZERO. Primeiro elemento é [0], não [1]. Isso confunde todo mundo no começo mas vocês vão se acostumar."

"Em C, o tamanho é fixo. Declarou 5, são 5. Não cresce nem encolhe."

---

## SLIDE 21 — Array com for (5 min)

Digitar junto o exemplo de soma e média.

"O for é o melhor amigo do array. O i serve de índice: notas[0], notas[1], notas[2]..."

"Dois detalhes importantes aqui: soma += notas[i] é atalho pra soma = soma + notas[i]. E dividir por 5.0 ao invés de 5 força o resultado a ser decimal. Em C, int dividido por int dá int (corta o decimal)."

Compilar e rodar.

---

## SLIDE 22 — Strings como array (3 min)

"Lembram que string em C é char[]? Agora vocês entendem por quê: é literalmente um array de caracteres."

"'Igor' na memória: I, g, o, r, \0. O \0 é o null terminator, diz pro computador onde a string acaba."

"Por isso char nome[6] e não [4]: 4 letras + \0 + 1 de segurança."

---

## SLIDE 23 — Matrizes (5 min)

"Matriz é um array de arrays. Duas dimensões: linhas e colunas."

Digitar junto:

```c
int tabuleiro[3][3] = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};
printf("%d\n", tabuleiro[1][2]); // 6
```

"Pensem numa planilha do Excel. tabuleiro[1][2] = linha 1, coluna 2 = 6."

---

## SLIDE 24 — Percorrendo matriz (4 min)

"Pra percorrer uma matriz, precisa de for dentro de for."

Digitar junto o exemplo do slide.

"O for de fora (i) anda pelas linhas. O de dentro (j) anda pelas colunas de cada linha. A cada linha completa, pula com \n."

"Convenção universal: i pra linhas, j pra colunas."

---

## SLIDE 25 — Exercício (7 min)

"Exercício: programa que pede 5 notas, calcula a média e mostra a maior nota."

Mostrar o código do slide. Deixar eles digitarem e rodarem.

"Notem o scanf com &notas[i]: o & continua necessário porque cada posição do array é uma variável float."

Desafio extra pra quem terminar: contar quantas notas ficaram acima da média.
