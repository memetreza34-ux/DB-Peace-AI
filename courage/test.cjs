const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const {faelle,wege,fragen}=vm.runInNewContext(['faelle','wege'].map(n=>fs.readFileSync(__dirname+'/src/'+n+'.js','utf8')).join(';')+';({faelle,wege,fragen})')
test('Fünf Szenen mit je sechs vollständigen Ausgängen',()=>{
  assert.equal(faelle.length,5)
  const saetze=new Set()
  faelle.forEach((f,i)=>{
    assert.ok(fragen[i])
    assert.equal(f[4].length,3)
    assert.equal(wege[i].length,3)
    for(const [frage,...optionen] of wege[i]){
      assert.ok(frage)
      assert.equal(optionen.length,2)
      for(const [wahl,satz,folge] of optionen){
        assert.ok(wahl && satz && folge)
        saetze.add(satz)
      }
    }
  })
  assert.equal(saetze.size,30)
})
