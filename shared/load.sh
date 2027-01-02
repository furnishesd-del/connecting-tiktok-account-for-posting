#!/bin/bash
# load shots.mjs, or say which caption name is wrong and what comes next
node -e "import('$PWD/shots.mjs').then(m=>console.log('ok',m.shots.length,m.DUR)).catch(e=>console.log(e.message))"
