# Arquitetura técnica

## Estrutura-alvo
\`\`\`
src/
  core/          # inicialização, loop, eventos e configuração
  player/        # controlador, câmera, aparência e animação
  world/         # regiões, streaming, terreno, colisões e interação
  combat/        # dano, alvos, estados e resolução de combate
  magic/         # escolas, feitiços, projéteis e VFX
  enemies/       # IA, navegação e chefes
  quests/        # objetivos, diálogos e recompensas
  inventory/    # itens, equipamentos e loot
  persistence/  # salvamento e migrações
  ui/            # HUD, menus e controles touch
  assets/        # registro e carregamento de assets
public/assets/
  characters/
  environments/
  creatures/
  vfx/
  audio/
android/         # gerado e mantido pelo Capacitor
docs/
\`\`\`

## Regras
- Módulos de domínio não devem depender de elementos do DOM.
- Estado de jogo centralizado e eventos tipados; evitar variáveis globais espalhadas.
- Carregamento assíncrono de GLB, texturas e áudio com tratamento de falhas.
- Usar instancing, LOD, compressão de texturas e carregamento por região conforme necessário.
- Separar dados de conteúdo (regiões, magias, itens) do código de execução.
- Não iniciar multiplayer P2P improvisado: futura cooperação deve usar servidor autoritativo.

## Alvos de desempenho
O orçamento será definido após medir em aparelhos reais. Iniciar com qualidade escalável: resolução dinâmica quando possível, sombras configuráveis, distância de visão, densidade de partículas e limite de luzes.
