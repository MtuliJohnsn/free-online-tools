import assert from 'node:assert/strict';
const luminance = hex => {
  const [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);
  return .2126*r+.7152*g+.0722*b;
};
const contrast=(a,b)=>{const values=[luminance(a),luminance(b)].sort((x,y)=>y-x);return (values[0]+.05)/(values[1]+.05);};

export function checkSitePreferences(prefs) {
  const { SITE_COLORS, readSiteColor, nextSiteColor, parseRecentTools, recentAfterVisit, RECENT_LIMIT }=prefs;
  const expected=['default','blue','green','purple','orange','rose'];
  assert.deepEqual(SITE_COLORS.map(c=>c.id),expected);
  assert.equal(readSiteColor(null).id,'default');
  assert.equal(readSiteColor('invalid').id,'default');
  let color=readSiteColor(null);
  for(let i=1;i<=expected.length*2;i++){
    color=nextSiteColor(color.id);assert.equal(color.id,expected[i%expected.length]);
    assert.deepEqual(readSiteColor(color.id),color);
  }
  for(const palette of SITE_COLORS){
    assert.ok(contrast('#ffffff',palette.accent)>=4.5,palette.id+' white button text');
    assert.ok(contrast(palette.accent,palette.wash)>=4.5,palette.id+' accent on light wash');
    assert.ok(contrast(palette.deep,palette.wash)>=4.5,palette.id+' deep text on wash');
    assert.ok(contrast('#ffffff',palette.ink)>=4.5,palette.id+' footer text');
    assert.ok(contrast('#ffffff',palette.deep)>=4.5,palette.id+' header text');
    assert.ok(contrast('#cbd5e1',palette.deep)>=4.5,palette.id+' footer links on deep gradient');
    assert.ok(contrast('#e2e8f0',palette.deep)>=4.5,palette.id+' muted footer text on deep gradient');
    assert.ok(contrast('#0f172a',palette.canvas)>=4.5,palette.id+' body text on page canvas');
    assert.ok(contrast(palette.accent,palette.canvas)>=4.5,palette.id+' accent on page canvas');
    assert.ok(contrast(palette.accent,palette.surface)>=4.5,palette.id+' accent on card surface');
  }
  assert.equal(new Set(SITE_COLORS.map(p=>p.canvas)).size,6);
  assert.equal(new Set(SITE_COLORS.map(p=>p.surface)).size,6);
  const isUtility=slug=>/^tool-[1-9]$/.test(slug);
  assert.deepEqual(parseRecentTools(null,isUtility),[]);
  assert.deepEqual(parseRecentTools('bad json',isUtility),[]);
  assert.deepEqual(parseRecentTools('{}',isUtility),[]);
  assert.deepEqual(parseRecentTools(JSON.stringify(['tool-1','invalid','tool-1',3,'tool-2','/tool-3','tool-3?query=private']),isUtility),['tool-1','tool-2']);
  let recent=[];
  for(let i=1;i<=9;i++)recent=recentAfterVisit(recent,'tool-'+i,isUtility);
  assert.equal(recent.length,RECENT_LIMIT);
  assert.deepEqual(recent,['tool-9','tool-8','tool-7','tool-6','tool-5','tool-4']);
  recent=recentAfterVisit(recent,'tool-6',isUtility);
  assert.deepEqual(recent,['tool-6','tool-9','tool-8','tool-7','tool-5','tool-4']);
  assert.deepEqual(recentAfterVisit(recent,'ai-guide',isUtility),recent);
  assert.deepEqual(parseRecentTools(JSON.stringify(recent),isUtility),recent);
  console.log('Site preferences: six-color wraparound, persisted/default palettes, accessible contrast and capped, validated recent tools passed');
}
