# PARADOXON Renew — catálogo de equipamentos

Setor: **04 / PRD · Paradoxon Products**, linha **Renew** (recondicionamento, upgrades e revenda de equipamentos).

## Identificação

Cada unidade física recebe um código imutável: `PXN-RNW-001`, `PXN-RNW-002`, etc. O número é sequencial, não reutilizável e independente de marca/modelo. O código é público e pode ser usado no controle interno; nunca publique número de série, patrimônio de terceiros ou informações pessoais.

## Publicar um produto

1. Abra `data/equipamentos.json`, copie o objeto de `equipamentos[0]` e altere `codigo` para o próximo número.
2. Preencha dados **reais e verificados**. Use `null` para números desconhecidos, `false` apenas quando a característica for comprovadamente ausente e `[]` para listas vazias. Nunca invente ficha técnica, garantia, licenças, velocidades ou saúde de bateria.
3. Adicione fotos próprias em `assets/images/renew/` e informe caminhos como `./assets/images/renew/PXN-RNW-001-frente.webp` na lista `imagens`.
4. Defina `publicado: true` para mostrar o item. O modelo inicial começa oculto, porque ainda não há notebook comprado ou revisado.
5. Preencha o preço como número (ex.: `799.90`) ou deixe `null` para "Valor sob consulta".
6. Informe `contato.whatsapp` (formato internacional, só dígitos: **55 + DDD + número**) ou `contato.email` para ativar o botão. Nenhum contato foi presumido.
7. Defina `status: "a_venda"` ou `"vendido"`. Ao vender, o cartão permanece no histórico, mas o botão de contato fica desativado.

### Observações

- O arquivo JSON é uma **fonte pública estática**, não um banco com escrita, autenticação ou estoque transacional. Alterações exigem commit/deploy e podem sofrer cache até a atualização.
- Não inclua custo de aquisição, margem, fornecedores, dados pessoais ou notas fiscais confidenciais nesse JSON público. Para inventário privado, use um arquivo separado não publicado ou um backend com autenticação.
- A rota `#equipamento=PXN-RNW-001` abre a ficha técnica; `#catalogo` retorna à lista. As demais seções institucionais permanecem intactas.
- A venda final exige conferência de disponibilidade e preço com o responsável; o status visual não reserva o equipamento.
- Para testar localmente, use `python -m http.server 8000` na raiz e abra `http://localhost:8000/`. O `fetch` do JSON pode ser bloqueado sob `file://`.
- Ajuste a seção e a navegação nos arquivos `index.html`, `css/renew.css` e `js/renew.js`.
