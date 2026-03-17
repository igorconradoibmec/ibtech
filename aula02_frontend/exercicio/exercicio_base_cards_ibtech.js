// ============================================
// NÍVEL 3: Faça o botão de tema funcionar
//
// 1. Pegue o botão pelo id "btnTema"
// 2. Adicione um addEventListener de "click"
// 3. Dentro da função, use document.body.classList.toggle("dark")
// 4. Não esqueça de criar a classe .dark no CSS!
//
// Dica:
// let btn = document.querySelector("#btnTema");
// btn.addEventListener("click", function() {
//     document.body.classList.toggle("dark");
// });
// ============================================



// ============================================
// DESAFIO: Criar mais cards com JavaScript
//
// 1. Crie um array de objetos com nome, cargo e bio
// 2. Use um for pra percorrer o array
// 3. Pra cada item, crie o HTML do card
// 4. Use document.querySelector("#container").innerHTML += novoHTML
//
// Dica:
// let membros = [
//     { nome: "Seu Nome", cargo: "Membro", bio: "Sua bio aqui" },
//     { nome: "Outro Nome", cargo: "Membro", bio: "Outra bio" }
// ];
//
// for (let i = 0; i < membros.length; i++) {
//     let m = membros[i];
//     let html = `
//         <div class="card">
//             <h2>${m.nome}</h2>
//             <p class="cargo">${m.cargo}</p>
//             <p class="bio">${m.bio}</p>
//         </div>
//     `;
//     document.querySelector("#container").innerHTML += html;
// }
// ============================================
