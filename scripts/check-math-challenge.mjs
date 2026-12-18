import assert from 'node:assert/strict';

// Execute against the same module as the browser, with separate mathematical
// oracles and deterministic seeds rather than trusting the displayed answers.
export function checkAdaptiveMath(math) {
  const { MATH_LEVELS, makeChallengeQuestion, makeMathRound, checkMathAnswer, parseMathAnswer, recordMathRound, freshMathProgress, readMathProgress } = math;
  assert.equal(MATH_LEVELS.length, 7);
  for (let n=2;n<=17;n++) for(let m=2;m<=7;m++) {
    const expected = [
      [n+4*m,n+2*m,n,n*m,n+2*m],
      [3*n,8*n,3*n,n+m+.75,60*n+5*m],
      [n+1,n*(m+2),n+m+3,n+11*m,n*m],
      [n,Math.hypot(3*n,4*n),.25*.25,n+m,108*n],
      [Math.pow(2,m)+n,4*n,m,(n+5)*(n+4)*(n+3)/6,Array.from({length:m},(_,i)=>n*2**i).reduce((a,b)=>a+b,0)],
      [12*m-4*n+4,8*m+4*n,2*n,n*n,n+m],
      [64+48*n+12*n*n,(n+3)*(n+2)/2*(m+2),2*n*4-12*m,4*n,6*(n+4)*(n+4)+96*(n+4)],
    ];
    for(let level=0;level<7;level++) for(let kind=0;kind<5;kind++) {
      const question=makeChallengeQuestion(level,kind,n,m);
      assert.equal(question.answer,expected[level][kind],question.prompt);
      assert.ok(question.solution.length>10);
      assert.ok(checkMathAnswer(String(expected[level][kind]),question.answer));
    }
  }
  let seed=123456;
  const random=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/2**32;};
  for(let level=0;level<7;level++)for(let round=0;round<100;round++){
    const questions=makeMathRound(level,random);
    assert.equal(questions.length,10);
    assert.equal(new Set(questions.map(q=>q.prompt)).size,10);
    assert.equal(questions.filter(q=>q.options).length,5);
    for(const q of questions){
      assert.ok(Number.isFinite(q.answer));
      if(q.options){
        assert.equal(new Set(q.options).size,4);
        assert.equal(q.options.filter(o=>o===q.answer).length,1);
      }
    }
  }
  for (const [value,result] of [['1/16',.0625],['-3/2',-1.5],['−3',-3],['.25',.25],['4.0',4],['0',0],['4/0',null],['',null],['1+3',null],['NaN',null],['4e3',null],['  ',null]]) assert.equal(parseMathAnswer(value),result,value);
  assert.equal(checkMathAnswer('1/16',.0625),true);
  assert.equal(checkMathAnswer('0.0624',.0625),false);
  let progress=freshMathProgress();
  for(let level=0;level<7;level++){
    progress=recordMathRound(progress,level,4);
    assert.equal(progress.unlocked,level);
    assert.equal(progress.best[level],4);
    progress=recordMathRound(progress,level,5);
    assert.equal(progress.unlocked,Math.min(level+1,6));
    assert.equal(progress.best[level],5);
    progress=recordMathRound(progress,level,1);
    assert.equal(progress.best[level],5);
    assert.deepEqual(readMathProgress(JSON.stringify(progress)),progress);
  }
  assert.equal(progress.completed,true);
  assert.deepEqual(recordMathRound(freshMathProgress(),6,10),freshMathProgress());
  assert.deepEqual(readMathProgress('bad json'),freshMathProgress());
  assert.deepEqual(readMathProgress('{"best":[-1,0,0,0,0,0,0]}'),freshMathProgress());
  assert.equal(readMathProgress('{"unlocked":6,"best":[0,0,0,0,0,0,10]}').unlocked,0);
  console.log('Adaptive math: 3,360 independently checked problem variants, 700 randomized rounds, answer parsing, pass/retry and all seven levels passed');
}
