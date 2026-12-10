s=require('fs'),
[a]=s.readdirSync('/input'),s.writeFileSync('/output/'+a.replace(/in$/,'out'),s.readFileSync('/input/'+a,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,a=>a.length+a[0]))