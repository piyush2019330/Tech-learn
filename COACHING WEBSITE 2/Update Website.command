#!/bin/bash
# One click: sends the latest files to Vercel.
cd "$(dirname "$0")"
command -v node >/dev/null 2>&1 || { echo "Node.js install nahi hai. nodejs.org se LTS install kijiye."; read -p "Enter dabaiye..." _; exit 1; }
[ -f public/index.html ] || { echo "public/index.html nahi mili. Naya index.html 'public' folder ke andar rakhiye."; read -p "Enter dabaiye..." _; exit 1; }
npx --yes vercel whoami >/dev/null 2>&1 || npx --yes vercel login
npx --yes vercel --prod --yes
read -p "Ho gaya. Enter dabaiye..." _
