// Exercise the embedded renderer math and serial routes without a GPU or audio device.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname,'../Console.html'),'utf8');
const script = id => html.split('<script id="'+id+'">')[1].split('</script>')[0];
const video = script('consoleVideoSynth'), mouth = script('consoleMouth');
const part = (s,a,b) => {
    const start=s.indexOf(a), end=s.indexOf(b,start);
    assert(start>=0 && end>start, a);
    return s.slice(start,end);
};
for (const [selector] of html.matchAll(/canvas:not\(#scopeCanvas\)[^'"{]+/g))
    assert(selector.includes(':not(#videoCanvas)'));
assert(html.includes('id="videoCanvas" hidden'));
assert(html.includes('window.ConsoleVideo?.onPhone(item, source)'));
assert(!/getUserMedia|createOscillator|new AudioContext/.test(video));
const ctx = vm.createContext({mode:0, clamp:x=>Math.max(0,Math.min(1,x))});
vm.runInContext(
    part(video,'const TAU','const el = id')+
    part(video,'function lissajous','function save()')+
    part(video,'function modulate','function stopFrame')+
    part(video,'let P, micOn','/* ------------------------------------------------------------------ GL')+
    `
    globalThis.figure = (x,y,phase,level,hi,react) => {
        P=Object.assign(defaults(0),{xr:x,yr:y,phase,react});
        lissajous(P,{level,hi});
        const n=trace(0,360,0,1,0,false);
        return Array.from({length:n},(_,i)=>[tgt[i*3],tgt[i*3+1],tgt[i*3+2]]).filter(p=>p[2]>0);
    };
    globalThis.xy = samples => {
        micOn=true; delaySamples=samples;
        tdata.fill(0); tdata[0]=.1; tdata[37]=.2;
        return [audioAt(0,0),audioAt(0,samples)];
    };
    globalThis.total=SCENES.length;
    `,ctx);
assert.equal(ctx.total,9);
const circle=ctx.figure(1,1,90,0,0,1);
assert.equal(circle.length,361);
for(const [x,y] of circle) assert(Math.abs(Math.hypot(x,y)-.83*.85)<1e-5);
for(const [x,y] of ctx.figure(1,1,0,0,0,1)) assert(Math.abs(x-y)<1e-6);
const knot=ctx.figure(3,2,45,0,0,1);
assert.notDeepEqual(knot,circle);
assert.notDeepEqual(ctx.figure(3,2,45,.4,.6,1),knot);
assert.deepEqual(ctx.figure(3,2,45,.4,.6,0),knot);
assert.equal(ctx.xy(0)[0],ctx.xy(0)[1]);
assert(Math.abs(ctx.xy(37)[0]-2*ctx.xy(37)[1])<1e-6);
const mouthCtx=vm.createContext({
    active:false, settings:{model:'sc01'}, buffer:'', dropping:false, samFramed:false,
    ConsoleVideo:{enabled:()=>true}, stopDemo(){}, clearSamLabelTimer(){},
    show(code){mouthCtx.codes.push(code);}, codes:[]
});
vm.runInContext(part(mouth,'const visemeTable','// Robomouth SC-01/SC-02')+
    part(mouth,'const tables = { sc01','let active = false')+
    part(mouth,'function receiveSam(', 'function use3D()'),mouthCtx);
mouthCtx.receive('E');mouthCtx.receive('H1\r\nSTOP\nRESULT foo\n');
mouthCtx.settings.model='sc02';mouthCtx.receive('SCH\nPA\n');
mouthCtx.settings.model='sam';mouthCtx.receiveSam('AA');
mouthCtx.settings.model='monk';mouthCtx.receiveSam('UW');mouthCtx.receiveSam('-');
mouthCtx.ConsoleVideo.enabled=()=>false;
mouthCtx.receiveSam('AA');
assert.deepEqual(mouthCtx.codes,['EH1','STOP','SCH','PA','AA','UW','-']);
console.log('PASS: nine scenes, X/Y phase and ratios, mono modulation, delay, isolated canvas, four serial models with heads off.');
