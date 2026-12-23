#!/usr/bin/env bash
# Baixa os dados de terceiros (não versionados) para ./data
set -euo pipefail
cd "$(dirname "$0")"; mkdir -p data/xref; cd data
# STEPBible TAHOT/TAGNT (CC BY 4.0, Tyndale House)
if [ ! -d step ]; then
  git clone --depth 1 --filter=blob:none --sparse https://github.com/STEPBible/STEPBible-Data.git step
  git -C step sparse-checkout set "Translators Amalgamated OT+NT"
fi
# Bíblia Livre (CC BY)
curl -fsSL -o biblialivre.json https://raw.githubusercontent.com/eversondeveloper/bibialivrejson/HEAD/biblialivrecorrecao1.json
# Referências cruzadas OpenBible.info (CC BY)
curl -fsSL -o xref/ob.zip https://raw.githubusercontent.com/trekhleb/bible-cross-references/HEAD/data/raw/openbible-cross-references.zip
(cd xref && unzip -o -q ob.zip)
