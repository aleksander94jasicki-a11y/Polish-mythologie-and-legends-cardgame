'use strict';

const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const root = join(__dirname,'../..');
const read = file => readFileSync(join(root,file),'utf8');
const engine = read('index.html').split('<script>')[1].split('const el=id=>')[0];
const data = read('browser/karten.js')+'\n'+read('browser/starter-v0.4.js')+'\n'+read('browser/rezepte-v0.6.js')+'\n'+read('browser/einzeldecks.js');
const nodeTransport = read('online/server.cjs');
const first = nodeTransport.indexOf('function publicState(');
const last = nodeTransport.indexOf('function createDuelServer(');
if (first < 0 || last < 0 || !engine) throw Error('Podania rule or public view source not found');
process.stdout.write(data+'\n'+engine+'\n'+nodeTransport.slice(first,last)+'\n'+read('online/relay/service.mjs'));
