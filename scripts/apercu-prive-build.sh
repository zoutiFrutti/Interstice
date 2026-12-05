#!/bin/sh
# Construit l'aperçu privé (Vercel, protégé par connexion Vercel).
# Copie les pages publiables du site et laisse de côté les dossiers internes,
# avec la même liste d'exclusions que _config.yml (GitHub Pages).
# Aucune clé, aucun appel IA, aucun article réservé : rien de tout cela n'est dans le dépôt.
set -eu
OUT=_apercu
rm -rf "$OUT"
mkdir "$OUT"
for f in *; do
  case "$f" in
    apercu-graphiste-35|coordination|coordination-console|docs|edition-premiere|propositions|recherche|scripts|supabase|tests|artifacts|node_modules|"$OUT"|_config.yml|vercel.json) continue ;;
  esac
  cp -R "$f" "$OUT/"
done
echo "Aperçu construit dans $OUT"
