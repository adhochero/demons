// drops the parts of the model code that nothing in the game uses. node shake.js out.js needed.json file...
const fs=require('fs'),ac=require('acorn'),walk=require('acorn-walk');
const[,,out,need,...files]=process.argv,N=JSON.parse(fs.readFileSync(need)),src=files.map(f=>fs.readFileSync(f,'utf8')).join('\n');
const com=[];const ast=ac.parse(src,{ecmaVersion:2022,onComment:com});
const items=[];for(const s of ast.body){
  const it={s,def:[],keep:false};
  if(s.type==='VariableDeclaration')for(const d of s.declarations){const ids=[];walk.simple(d.id,{Pattern(){},Identifier(n){ids.push(n.name)},VariablePattern(n){ids.push(n.name)}},walk.base);it.def.push(...ids)}
  else if(s.type==='FunctionDeclaration')it.def.push(s.id.name);
  else if(s.type==='ExpressionStatement'&&s.expression.type==='AssignmentExpression'&&s.expression.left.type==='MemberExpression'&&s.expression.left.object.name==='BUILD'&&!s.expression.left.computed)it.def.push('BUILD.'+s.expression.left.property.name);
  else if(s.type==='ExpressionStatement'&&s.expression.type==='CallExpression'&&s.expression.callee.name==='kitBuild'){const n=s.expression.arguments[0].value;it.def.push('BUILD.'+n,'BUILD.'+n+'_m')}
  else it.keep=true;
  // what it uses
  it.uses=new Set();walk.full(s,n=>{if(n.type==='Identifier')it.uses.add(n.name);if(n.type==='MemberExpression'&&n.object.name==='BUILD'&&!n.computed)it.uses.add('BUILD.'+n.property.name)});
  items.push(it)}
const want=new Set(N.map(n=>'BUILD.'+n).concat(['BUILD','STAND','skinned','M_']));let grew=true;const on=new Set();
while(grew){grew=false;for(const it of items){if(on.has(it))continue;if(it.keep||it.def.some(d=>want.has(d))){on.add(it);grew=true;for(const u of it.uses)want.add(u)}}}
let o='',last=0,cut=[];const sorted=items;for(let i=0;i<sorted.length;i++){const it=sorted[i],a=i?sorted[i-1].s.end:0,b=it.s.end;/* the comment above belongs to it */if(on.has(it))o+=src.slice(a,b);else cut.push(it.def.join('+')||'?')}
fs.writeFileSync(out,o+'\n');console.log('kept',on.size,'of',items.length,'size',src.length,'to',o.length);console.log('dropped:',cut.join(' '));
