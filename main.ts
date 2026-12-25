let f=require("fs"),e=process.env,i=e.MAKEFUN_INPUT_DIR||"/input",n=f.readdirSync(i)[0],t=f.readFileSync(i+"/"+n)+"";
f.writeFileSync((e.MAKEFUN_OUTPUT_DIR||"/output")+"/"+n.slice(0,-3)+".out",t.replace(/[^\n]+/g,s=>[...s].reverse().join(""))+(t&&t.at(-1)!="\n"?"\n":""));
