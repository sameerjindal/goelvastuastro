#!/usr/bin/env sh
# Usage: ./scripts/set-domain.sh yourdomain.com
# Replaces the placeholder domain in the canonical link, social tags, structured data,
# robots.txt and sitemap.xml, and writes the CNAME file GitHub Pages needs.
set -eu
NEW="${1:?Usage: $0 yourdomain.com}"
OLD="goelvastuastro.com"
cd "$(dirname "$0")/.."
for f in index.html 404.html robots.txt sitemap.xml; do
  sed -i.bak "s/$OLD/$NEW/g" "$f" && rm -f "$f.bak"
done
printf '%s\n' "$NEW" > CNAME
echo "Done. Domain set to $NEW and CNAME written."
