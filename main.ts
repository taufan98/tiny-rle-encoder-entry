r=require('fs'),{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,f=r.readdirSync(i)[0]
r.writeFileSync(o+'/'+f.slice(0,-2)+'out',(r.readFileSync(i+'/'+f)+'').replace(/.*\n/,'').replace(/(.)\1*/g,(a,b)=>a.length+b))
