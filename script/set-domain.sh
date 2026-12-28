#!/usr/bin/env sh
# Usage: ./scripts/set-domain.sh yourdomain.com
# Replaces the placeholder domain in the canonical link, social tags, structured data,
# robots.txt and sitemap.xml, and writes the CNAME file GitHub Pages needs.
set -eu
NEW="${1:?Usage: $0 yourdomain.com}"
OLD="goelvastuastro.com"
cd "$(dirname "$0")/.."
for f in index.html 404.html robots.txt sitemap.xml; do
  # keep the Instagram link on the original domain while everything else moves
  sed -i.bak -e "s/instagram\.$OLD/INSTAGRAM_LINK_KEEP/g" -e "s/$OLD/$NEW/g" -e "s/INSTAGRAM_LINK_KEEP/instagram.$OLD/g" "$f" && rm -f "$f.bak"
done
printf '%s\n' "$NEW" > CNAME
echo "Done. Domain set to $NEW and CNAME written."
echo "Note: the Instagram link still points to instagram.$OLD. Update it in index.html if that address moves."
