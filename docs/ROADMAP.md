# ARCANE — Roadmap de produção

## Fase 0 — Fundação e build
- [x] Repositório público e protótipo Three.js inicial.
- [x] Wrapper Capacitor e workflow de APK criado.
- [x] Definição oficial de direção artística, mundo, magia, personagem e multiplayer futuro.
- [ ] Corrigir e validar o pipeline de Android APK em runner limpo.
- [ ] Separar o protótipo em módulos e adicionar verificações automáticas.

## Fase 1 — Vertical slice jogável
- [ ] Substituir o mago geométrico por personagem GLB rigado, com animações.
- [ ] Implementar locomotion: idle, walk, run, jump, dodge e cast.
- [ ] Câmera de terceira pessoa com colisão e sensibilidade ajustável.
- [ ] Colisão de cenário, navegação e interação confiável.
- [ ] Combate com seleção de alvo, projétil, área, escudo e telecinese.
- [ ] Um inimigo comum e um mini-chefe com estados de IA.
- [ ] Uma missão completa com NPC, objetivo e recompensa.
- [ ] Tela de criação inicial com presets e componentes modulares.
- [ ] Teste real em Android de desempenho, controles e estabilidade.

## Fase 2 — Sistemas de RPG
- [ ] Inventário, equipamentos, atributos e loot.
- [ ] Progressão, árvore de habilidades e salvamento persistente.
- [ ] Diálogos, diário de missões e marcadores.
- [ ] Mais escolas de magia e combinações.
- [ ] Áudio, feedback de impacto e acessibilidade de controles.

## Fase 3 — Regiões e conteúdo
- [ ] Vale das Cinzas completo.
- [ ] Bosque Velado.
- [ ] Várzea dos Afogados.
- [ ] Serra do Véu.
- [ ] Coroa Partida.
- [ ] Chefes, masmorras, eventos e missões secundárias.

## Fase 4 — Cooperação futura
- [ ] Definir arquitetura de rede, servidor autoritativo e persistência de sessão.
- [ ] Sincronizar movimento, combate, inimigos, missões e inventário.
- [ ] Testes de latência, reconexão, segurança e prevenção de trapaças.
- [ ] Liberar coop somente após a experiência single-player estar estável.

## Critérios de aceite por entrega
1. O projeto compila sem erros.
2. A funcionalidade pode ser usada no navegador e no APK quando aplicável.
3. Controles touch e interface são testados em tela pequena.
4. Não remover sistemas existentes sem necessidade e sem documentar a mudança.
5. Registrar limitações conhecidas, origem e licença de assets.
