const http = require('http');
const cases = [
  { name: 'TEST 1', data: ['A->B','A->C','B->D'] },
  { name: 'TEST 2', data: ['A->B','A->B','A->B'] },
  { name: 'TEST 3', data: ['A->D','B->D'] },
  { name: 'TEST 4', data: ['X->Y','Y->Z','Z->X'] },
  { name: 'TEST 5', data: ['hello','1->2','A->'] }
];

function send(caseData){
  return new Promise((resolve,reject)=>{
    const body = JSON.stringify({data:caseData.data});
    const opts = {method:'POST',host:'127.0.0.1',port:5000,path:'/bfhl',headers:{'Content-Type':'application/json','Content-Length':Buffer.byteLength(body)}};
    const req = http.request(opts, res => {
      let data='';
      res.on('data', ch => data+=ch);
      res.on('end', ()=> resolve({ status: res.statusCode, body: data }));
    });
    req.on('error', err => reject(err));
    req.write(body);
    req.end();
  });
}

(async()=>{
  for(const c of cases){
    try{
      const res = await send(c);
      console.log('---', c.name, 'status', res.status);
      console.log(res.body);
    }catch(err){
      console.error('ERROR', c.name, err.message);
    }
  }
})();
