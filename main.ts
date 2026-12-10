r=require('fs'),f=r.readdirSync('/input')[0]
r.writeFileSync('/output/'+f.slice(0,-2)+'out',(r.readFileSync('/input/'+f)+'').replace(/.*\n/,'').replace(/(.)\1*/g,(a,b)=>a.length+b))
