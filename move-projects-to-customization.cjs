const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'dist');
const route='/customization/oem-odm';
const oldPage=path.join(root,'projects.html'),newPage=path.join(root,'customization/oem-odm.html');
fs.mkdirSync(path.dirname(newPage),{recursive:true});
if(fs.existsSync(oldPage))fs.renameSync(oldPage,newPage);
function walk(d){return fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)])}
for(const file of walk(root).filter(f=>f.endsWith('.html'))){
 let s=fs.readFileSync(file,'utf8');
 s=s.replace(/<a\b[^>]*href="(?:\/projects(?:\.html)?|\/?#projects)"[^>]*>\s*(?:PROJECTS|Projects)\s*<\/a>/g,'');
 s=s.replace(/href="\/projects(?:\.html)?(?=["?#])/g,`href="${route}`);
 s=s.replace(/href="\/#oem-odm"(?=>OEM \/ ODM Customization<)/g,`href="${route}"`);
 s=s.replace(/href="\/#oem-odm"(?=>Customization<)/g,`href="${route}"`);
 if(file===newPage){s=s.replace(/<title>[\s\S]*?<\/title>/,'<title>OEM / ODM Customization | ELVARO Lighting</title>')
 .replace('https://www.elvarolighting.com/projects','https://www.elvarolighting.com'+route)
 .replace('>PROJECT SOLUTIONS</p>','>OEM / ODM CUSTOMIZATION</p>');}
 fs.writeFileSync(file,s);
}
const config=JSON.parse(fs.readFileSync('vercel.json','utf8'));
config.redirects=(config.redirects||[]).filter(r=>!['/projects','/projects.html'].includes(r.source));
config.redirects.push({source:'/projects',destination:route,permanent:false},{source:'/projects.html',destination:route,permanent:false});
fs.writeFileSync('vercel.json',JSON.stringify(config,null,2)+'\n');
// Keep future page generation aligned with the revised site structure.
let generator=fs.readFileSync('build-projects.cjs','utf8');
generator=generator.replace("path.join(root,'projects.html')","path.join(root,'customization/oem-odm.html')")
 .replace('Project Lighting &amp; Smart Home Solutions | ELVARO Lighting','OEM / ODM Customization | ELVARO Lighting')
 .replaceAll('https://www.elvarolighting.com/projects','https://www.elvarolighting.com'+route)
 .replace('>PROJECT SOLUTIONS</p>','>OEM / ODM CUSTOMIZATION</p>')
 .replaceAll('href="/projects"',`href="${route}"`)
 .replace('Built Projects solutions page and updated project navigation.','Built OEM / ODM customization page and updated solution links.');
fs.writeFileSync('build-projects.cjs',generator);
let backlight=fs.readFileSync('build-backlighting-solution.cjs','utf8').replace('href="/#oem-odm">OEM / ODM Customization',`href="${route}">OEM / ODM Customization`);
fs.writeFileSync('build-backlighting-solution.cjs',backlight);
let notes=fs.readFileSync('PROJECTS-MAINTENANCE.md','utf8').replace('Public route: `/projects`. Static source: `dist/projects.html`. Navigation throughout the existing site now points to this route.','Public route: `/customization/oem-odm`. Static source: `dist/customization/oem-odm.html`. Open it through Customization → OEM / ODM Customization. The Projects navigation item is removed. The old `/projects` route temporarily redirects to this page.');
fs.writeFileSync('PROJECTS-MAINTENANCE.md',notes);
console.log('Moved full Projects experience to OEM/ODM; removed Projects navigation; preserved legacy redirects.');
