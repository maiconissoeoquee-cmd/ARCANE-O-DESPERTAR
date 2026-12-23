# ARCANE — O Despertar | Visão oficial do jogo

## Identidade
- Gênero: RPG de ação 3D, fantasia medieval sombria.
- Visual: realista, materiais PBR, iluminação atmosférica, sombras, neblina e efeitos mágicos.
- Plataforma inicial: Android (APK) e navegador para desenvolvimento/testes.
- Câmera: terceira pessoa.
- Modo inicial: single-player; cooperação online é meta futura, não parte do primeiro lançamento.

## Pilares
1. Combate mágico livre: escolas combináveis, sem limitar o jogador a quatro elementos.
2. Personagem próprio: criação de rosto, cabelo, corpo, roupas, armaduras e equipamentos.
3. Exploração: várias regiões menores, densas e distintas, conectadas por caminhos, passagens e progressão narrativa.
4. RPG: missões, NPCs, inventário, progressão, habilidades e chefes.
5. Responsividade: controles touch configuráveis e desempenho escalável para Android.

## Escolas de magia planejadas
- Elemental: fogo, água, gelo, ar, terra, raio e natureza.
- Arcana: energia, projéteis, barreiras, amplificação e dissipação.
- Espiritual: cura, proteção, luz, sombras e interação com espíritos.
- Invocação: familiares, criaturas, armas e constructos.
- Mental: telecinese, controle de objetos, percepção e ilusões.
- Espaço-tempo: portais, deslocamento, lentidão e aceleração.
- Transformação: metamorfose, alteração de matéria e aprimoramentos.
- Alquimia/rúnica: encantamentos, armadilhas, selos e preparação de itens.

As escolas são categorias de design. A implementação será gradual, com custos, recargas, regras de combinação e contrajogo para manter o combate legível e equilibrado.

## Regiões iniciais propostas
1. Vale das Cinzas — região introdutória, floresta, estrada, ruínas e primeiro cristal.
2. Bosque Velado — mata densa, santuários e criaturas naturais corrompidas.
3. Várzea dos Afogados — pântano, ruínas submersas e magia espiritual.
4. Serra do Véu — montanhas, minas e fortalezas.
5. Coroa Partida — cidade medieval, distritos, NPCs e linha principal de missões.

Cada região será uma área própria, com identidade visual, objetivos, inimigos e orçamento de desempenho.

## Criação do personagem
- Base corporal e proporções.
- Tons e detalhes de pele.
- Rostos e características faciais.
- Cabelos e barbas.
- Vestimentas, mantos, armaduras e acessórios.
- Equipamentos visíveis e cosméticos.
- Presets salvos localmente.

A personalização completa depende de modelos 3D modulares, malhas compatíveis e materiais preparados; os seletores de cor do protótipo atual não equivalem a esse sistema final.

## Diretrizes técnicas
- Three.js/WebGL para renderização inicial.
- GLB/GLTF para personagens, ambientes, animações e objetos.
- Capacitor para empacotar o jogo como aplicativo Android.
- Código organizado por domínio: core, player, world, combat, magic, quests, UI, persistence.
- Multiplayer cooperativo somente depois de estabilizar combate, salvamento, autoridade de estado e sincronização.

## Qualidade e licenças
Todo recurso externo deve ter licença verificada e origem registrada em ASSET_CREDITS.md. Priorizar CC0, domínio público ou licença que permita o uso pretendido. Não incluir modelos pagos, ripados ou com licença incerta.

## Escopo honesto
O repositório atual é um protótipo técnico inicial. A visão acima é o alvo de produção, não uma afirmação de que todos esses sistemas já estejam implementados.
