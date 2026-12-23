# Bíblia aplicada em teia — com originais e interlinear

Aplicativo web (HTML único) para estudo bíblico:

- **Teia temática** — 20 versículos ligados entre si (citação, eco, tema, tensão), com hebraico/grego, interlinear palavra por palavra, vozes de teólogos protestantes e das ciências sociais, e aplicações.
- **Livros** — os 66 livros em português (Bíblia Livre), com o texto original (STEPBible) e 341 mil referências cruzadas (OpenBible.info) desenhadas como teia.
- **Doutrinas** — 9 linhas teológicas (Escritura, Deus, Cristo, Espírito, ser humano, pecado, salvação, igreja, escatologia) ao longo do cânon.
- **Pesquisa rápida** — toque em qualquer referência para ver a teia daquele versículo; busca por referência ou por palavra.

## Como gerar

```bash
./fetch_data.sh                 # baixa os dados de terceiros para ./data (não versionado)
cd build
python3 build_lib.py            # gera site/books.json e site/{p,x,o}/*.json
python3 build.py                # gera site/index.html (template + content/lex/doc + lib/doc/qs.js)
python3 pack_offline.py         # gera ../dist/biblia-aplicada-offline.html (tudo num arquivo, sem internet)
```

Para ver a versão online: `python3 -m http.server 8765 -d build/site` e abra http://localhost:8765/.
Os scripts em `tests/` (Playwright) abrem esse servidor ou o arquivo offline e conferem as telas.

`build/extract.py` gerou `build/words.json` (palavras dos 22 versículos da teia temática) a partir dos arquivos TAHOT/TAGNT:
`python3 extract.py "../data/step/Translators Amalgamated OT+NT"`.

## Arquivos

| Arquivo | Conteúdo |
|---|---|
| `build/template.html` | página, estilos, teia temática, interlinear |
| `build/content.py` | os 20 nós e 28 ligações da teia temática |
| `build/lex.py` | dicionário Strong em português |
| `build/doc.py` | as 9 doutrinas |
| `build/lib.js`, `doc.js`, `qs.js` | vistas Livros, Doutrinas e Pesquisa rápida |

## Fontes e licenças dos dados

- Hebraico (WLC) e grego (NA28/TR), transliteração, Strong e morfologia: **STEPBible.org** TAHOT/TAGNT, Tyndale House, CC BY 4.0.
- Texto em português: **Bíblia Livre** (CC BY).
- Referências cruzadas: **OpenBible.info** (CC BY), via `trekhleb/bible-cross-references`.

Página preparada com auxílio de IA: confira as citações nas edições indicadas antes de usá-las em sermão, aula ou publicação.
