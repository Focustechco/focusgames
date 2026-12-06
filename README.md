# Focus Games

Plataforma de jogos educativos em português, com trilhas de aprendizagem, arcade e o módulo Geografia Mundial.

## Executar e publicar

- `python3 -m http.server 8080 --directory public` abre a interface e os jogos no navegador. A execução estática salva o progresso localmente.
- `python3 scripts/build.py` gera o Worker em `dist/server/index.js`. Este é o ponto de entrada usado pelo site publicado.
- A publicação usa o manifesto `.openai/hosting.json` e a sequência de migrações em `drizzle/`. O servidor usa a identidade autenticada do provedor Sites para associar perfis e placares ao banco D1.

## Geografia Mundial

O módulo fica em **Conhecimentos → Geografia Mundial**. O atlas contém 193 Estados-membros da ONU, os dois Estados observadores e oito territórios adicionais. As estimativas populacionais usam 2024 como referência. Os contornos são simplificados para exibição e jogos.

- Banco principal em `public/world/countries.json`, geometria em `public/world/geography.geojson` e bandeiras em `public/world/flags/`.
- Fontes do banco: [GeoNames](https://www.geonames.org/data-sources.html), [World Bank](https://data.worldbank.org/indicator/SP.POP.TOTL), [Unicode CLDR](https://cldr.unicode.org/), [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) e [lista de Estados observadores da ONU](https://www.un.org/en/about-us/non-member-states).
- `python3 scripts/update-world.py --help` descreve as entradas da atualização. A geração requer GDAL, Node.js e o mapa do QGIS.
- Campanha e partidas de treino usam o mesmo motor. O perfil autenticado sincroniza partidas concluídas e o último ponto de retomada. Os placares de geografia somam XP e o semanal reinicia na segunda-feira, no horário de Fortaleza.
