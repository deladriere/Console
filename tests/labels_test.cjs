// Exercise Console's actual spoken-label parser and serial reader.
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '../Console.html'), 'utf8');
const mouth = html.match(/<script id="consoleMouth">([\s\S]*?)<\/script>/)[1];
const tables = vm.createContext({});
vm.runInContext(mouth.slice(mouth.indexOf('const visemeTable'), mouth.indexOf('// Robomouth SC-01/SC-02')) +
    ';globalThis.phones=[...votraxSC01Table,...votraxSC02Table,...samTable,...monkTable].map(item=>item.code);', tables);
const phones = new Set(tables.phones);
const helper = html.slice(html.indexOf('    function createSpokenLabelInput('), html.indexOf('    function createNumberInput('));
const readerCode = html.slice(html.indexOf('    async function readSerialLoop('), html.indexOf('    function cleanCaption('));
const captions = html.slice(html.indexOf('    function cleanCaption('), html.indexOf('    function wrapSentence('));
const shown = [];
const context = vm.createContext({ out: text => shown.push(text), isPhoneme: code => phones.has(code.toUpperCase()) });
vm.runInContext(helper + ';globalThis.input=createSpokenLabelInput(out,isPhoneme);', context);
const stream = 'COMPUTER\r\nK\r\nUH1\r\nM\r\nP\r\nY1\r\nIU\r\nU1\r\nT\r\nER\r\nSTOP\r\n' +
    'PROGRAM\r\nP\r\nR\r\nO1\r\nG\r\nR\r\nAE1\r\nEH3\r\nM\r\nSTOP\r\n';
for (let split = 0; split <= stream.length; split++) {
    shown.length = 0; context.input.reset();
    context.input.receive(stream.slice(0, split)); context.input.receive(stream.slice(split));
    assert.deepStrictEqual(shown, ['COMPUTER', 'PROGRAM']);
}
shown.length = 0;
for (const char of stream + stream) context.input.receive(char);
assert.deepStrictEqual(shown, ['COMPUTER', 'PROGRAM', 'COMPUTER', 'PROGRAM']);
shown.length = 0;
context.input.receive('Talko 2 Robotrax v0.9.1\nRESULT label="COMPUTER" status=done clipped=0\n');
context.input.receive('sample_hz=40000\nPLAY malformed\n' + [...phones].join('\n') + '\n');
assert.deepStrictEqual(shown, []);
context.input.receive('PLAY bank=8 item=1 label="COMPUTER" mode=speech\n');
context.input.receive('PLAY bank=7 item=2 label="STOP" mode=speech\n');
context.input.receive('YES\nNO\nMY NAME IS VOTRAX\nFÜNF\n');
assert.deepStrictEqual(shown, ['COMPUTER', 'STOP', 'YES', 'NO', 'MY NAME IS VOTRAX', 'FÜNF']);
shown.length = 0;
context.input.receive('x'.repeat(520) + 'suffix\n\x00bad\n');
context.input.receive('UNFINISHED'); context.input.reset(); context.input.receive('\nSPEECH\n');
assert.deepStrictEqual(shown, ['SPEECH']);

async function replay(chunks) {
    const labels = [], articulations = [], sam = [], bit = [];
    let index = 0, resetCount = 0;
    const ctx = vm.createContext({ captionBuffer: '', currentTextInputMode: 'labels', textDisplayEnabled: true,
        serialConnected: true, bytesReceived: 0, latestCaption: '', currentLine: '',
        wordSliceTimer: null, wordSliceToken: 0, clearTimeout(){},
        console: { log(){}, error(e){ throw e; } }, numberInput: { reset(){} },
        showSpokenLabel: text => labels.push(text), isPhoneme: code => phones.has(code.toUpperCase()),
        resetSpokenLabels(){ resetCount++; }, stopWordSlicing(){},
        window: { ConsoleMouth: { receive: text => articulations.push(text), receiveSam: code => sam.push(code), reset(){} },
            ConsoleBit: { receive: text => bit.push(text), reset(){} } },
        reader: { async read(){ return index < chunks.length ? { value: chunks[index++], done: false } : { done: true }; } }
    });
    vm.runInContext(helper + captions + readerCode +
        '\nconst spokenLabelInput=createSpokenLabelInput(showSpokenLabel,isPhoneme);', ctx);
    await ctx.readSerialLoop();
    assert.equal(resetCount, 1);
    assert.deepStrictEqual(bit, chunks.filter(Boolean));
    return { labels, articulations: articulations.join(''), sam };
}
(async () => {
    for (const size of [1, 2, 7, 64, stream.length]) {
        const chunks = []; for (let i = 0; i < stream.length; i += size) chunks.push(stream.slice(i, i + size));
        const result = await replay(chunks);
        assert.deepStrictEqual(result.labels, ['COMPUTER', 'PROGRAM']);
        assert.equal(result.articulations, stream, 'Head receives the unchanged phoneme stream');
    }
    const mixed = 'YES\n\x1eCAP:STOP\x1f\n\x1eSAM:/H\x1f\x1eSAM:EH\x1f' +
        '\x1eVAX:[:rate 150]Hello [_<0,1>]from the robot.\x1f\nSTOP\n';
    for (let split = 0; split <= mixed.length; split++) {
        const result = await replay([mixed.slice(0, split), mixed.slice(split)]);
        assert.deepStrictEqual(result.labels, ['YES', 'STOP', 'Hello from the robot.']);
        assert.deepStrictEqual(result.sam, ['/H', 'EH']);
        assert.equal(result.articulations, 'YES\n\n\nSTOP\n');
    }
    console.log('PASS: actual label parser and USB reader; bank 8 labels, every split, repeats, diagnostic/phoneme filtering, bounded input, reset, legacy PLAY, CAP/VAX captions and unchanged head/Bit/SAM routing.');
})().catch(error => { console.error(error); process.exitCode = 1; });
