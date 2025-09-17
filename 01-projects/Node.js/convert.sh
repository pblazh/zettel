#!/bin/sh

tail +7 ./Learning-plan.md >tmp.md
pandoc --from 'markdown+pipe_tables+grid_tables' -css='./style.css' -t html5 -o ./Learning-plan.html -s tmp.md
rm tmp.md
sed -i '' -e 's/"ss=/"/' Learning-plan.html
sed -i '' -e 's/<title>tmp<\/title>/<title>Node.js learning-plan<\/title>/' Learning-plan.html
## pandoc --from 'markdown+pipe_tables+grid_tables' -css='./style.css' -t pdf --pdf-engine basictex -o ./Learning-plan.html -s tmp.md
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless --disable-gpu \
  --print-to-pdf=Learning-plan.pdf Learning-plan.html
