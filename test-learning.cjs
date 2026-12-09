const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {JSDOM}=require('jsdom');
const base=__dirname+'/',read=f=>fs.readFileSync(base+f,'utf8');
const dom=new JSDOM('<main id="screen"></main>',{url:'https://test.example',runScripts:'outside-only'}),w=dom.window;
w.eval(read('curriculum.js'));w.eval(read('learning.js'));
const d=w.DOG_CURRICULUM;
assert.equal(d.lessons.length,19);assert.equal(d.guides.length,10);assert.equal(Object.keys(d.sources).length,27);
assert.equal(new Set(d.lessons.map(x=>x.id)).size,19);
for(const l of d.lessons){assert.equal(l.practice.length,3);assert.equal(l.concepts.length,3);assert(l.sources.every(id=>d.sources[id]));for(const q of [l.guided,...l.practice]){assert.equal(q.options.length,4);assert.equal(q.why.length,4);assert(q.correct>=0&&q.correct<3);assert(q.why.every(x=>x.length>15))}}
let owner='a',page='path',accounts={a:{progress:{lipLicking:{completed:true},curriculum:{}}},b:{progress:{curriculum:{}}}},engine;
const screen=w.document.querySelector('main');
const host={screen,owner:()=>owner,progress:()=>accounts[owner].progress.curriculum,legacyCompleted:()=>true,notes:()=>accounts[owner].notes||{},saveProgress:(id,s)=>{accounts[owner].progress.curriculum[id]=JSON.parse(JSON.stringify(s));return true},saveNotes:n=>{accounts[owner].notes=n;return true},go:p=>{page=p;render()},refresh:()=>render(),focus:()=>screen.querySelector('h1')?.focus()};
engine=w.DogLearning.create(host);function render(){screen.innerHTML=engine.render(page)||''}function click(action,value){const b=[...screen.querySelectorAll('button')].find(x=>x.dataset.edu===action&&(value===undefined||x.dataset.value===value));assert(b,`Missing ${action} ${value} in ${page}`);engine.handle(b)}function select(name,value){const t=screen.querySelector(`input[name="${name}"][value="${value}"]`);assert(t);t.checked=true;engine.change(t)}
for(const l of d.lessons){page='edu-'+l.id;render();assert(screen.textContent.includes(l.objective));click('stage','1');click('check');assert(screen.querySelector('[role=alert]').textContent);select('edu-guided',3);click('check');assert(screen.textContent.includes(l.guided.why[3]));click('stage','2');click('next');assert.equal(accounts.a.progress.curriculum[l.id].index,0);for(let i=0;i<3;i++){select('edu-practice',3);click('next')}assert.equal(accounts.a.progress.curriculum[l.id].firstScore,0);assert(screen.textContent.includes('Review your reasoning'));click('review');for(let i=0;i<3;i++){select('edu-practice',l.practice[i].correct);click('next')}assert.equal(accounts.a.progress.curriculum[l.id].firstScore,0);click('complete');assert(accounts.a.progress.curriculum[l.id].completed);const t=screen.querySelector('#edu-reflection');t.value='<img src=x onerror=alert(1)>';engine.input(t);render();assert(!screen.querySelector('img'));assert.equal(screen.querySelector('textarea').value,t.value);}
assert(accounts.a.progress.lipLicking.completed);
engine=w.DogLearning.create(host);page='path';render();assert(screen.textContent.includes('COMPLETED'));page='edu-whole-body';render();assert(screen.textContent.includes('What to take with you'));
owner='b';render();assert(!screen.querySelector('textarea'));assert(screen.textContent.includes('Part 1 of 4'));assert.equal(Object.keys(accounts.b.progress.curriculum).length,0);
accounts.b.progress.curriculum['whole-body']={stage:3,feedback:true,completed:true,answers:[null,9,-1],index:9};engine=w.DogLearning.create(host);render();assert(screen.textContent.includes('Question 3 of 3'));assert(!screen.textContent.includes('Current answers:'));
for(const p of ['path','everyday','first-dog','guide','sources','concept-ai','concept-sounds']){page=p;render();assert(screen.querySelector('h1'));assert(!/coming soon|not built yet/i.test(screen.textContent))}
page='concept-ai';render();const note=screen.querySelector('[data-note=observation]');note.value='<script>alert(1)</script>';engine.input(note);click('save-notes');assert.equal(accounts.b.notes.observation,note.value);assert.equal(screen.querySelectorAll('script').length,0);
let revoked=[];w.URL.createObjectURL=()=> 'blob:test-photo';w.URL.revokeObjectURL=u=>revoked.push(u);
engine.change({id:'edu-photo',files:[{type:'text/html',size:100}]});assert(screen.textContent.includes('Choose a JPG'));
engine.change({id:'edu-photo',files:[{type:'image/png',size:100}]});assert(screen.querySelector('img'));assert(!JSON.stringify(accounts.b).includes('blob:'));owner='a';render();assert(!screen.querySelector('img'));assert(revoked.includes('blob:test-photo'));assert(!screen.querySelector('textarea').value.includes('script'));
assert(!read('learning.js').includes('fetch('));assert(!read('learning.js').includes('XMLHttpRequest'));
// Every inline script must remain syntactically valid after integration.
const htmlDom=new JSDOM(read('index.html'));for(const s of htmlDom.window.document.scripts)if(!s.src&&s.textContent.trim())new vm.Script(s.textContent);
console.log('PASS: 19 complete flows, 76 questions, retries, first-attempt retention, resume, account isolation, corrupt state, notebook privacy, escaping and inline syntax.');
dom.window.close();htmlDom.window.close();
