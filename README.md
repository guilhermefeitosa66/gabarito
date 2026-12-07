# Cartão-resposta dos simulados IFPI

Página para marcar as respostas dos simulados do Exame Classificatório IFPI 2027.1
(técnico integrado ao médio): 60 questões, 01–30 Português e 31–60 Matemática.

- Escolha o simulado do dia (já vem selecionado pela data) e escreva seu nome.
- **Início** e **Término** são automáticos e não dá para editar: o início é marcado no primeiro toque numa
  letra, e o término quando as 60 questões ficam marcadas (se você baixar antes disso, vale a hora do
  download). O campo **Restante** faz a contagem regressiva das 4h da prova real.
- Português e Matemática ficam em abas (toque na aba ou arraste para o lado), 15 questões por coluna.
- Toque na letra para marcar; toque de novo para desmarcar. As marcações ficam salvas no aparelho.
- No fim, **Baixar respostas** gera um `.txt` e **Salvar imagem** gera um `.png` do cartão.
  No celular abre o menu de compartilhar, para mandar direto no WhatsApp ou Telegram.

## Instalar no celular

É um PWA: funciona sem internet e vira um ícone na tela inicial.

- **Android (Chrome):** toque em **⬇ Instalar** no topo da página (ou no menu ⋮ → Instalar app).
- **iPhone (Safari):** Compartilhar → **Adicionar à Tela de Início**. A página mostra essa dica na primeira visita.

## Versão nova

Quando sai uma versão nova, o app mostra uma tarja no topo: **Saiu uma versão nova do cartão. Atualizar**.
Ao abrir (e ao voltar para o app), ele compara a sua `VERSAO` com o `versao.json` publicado. As marcações
não se perdem ao atualizar. Quem carimba a versão é o `.githooks/pre-commit`, em todo commit que muda o app;
num clone novo, ative com `git config core.hooksPath .githooks`.

O gabarito não fica aqui: a correção é feita à parte.
