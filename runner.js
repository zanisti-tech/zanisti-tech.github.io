/* کارپێکردنی Python و SQL لەناو وێبگەڕ (بۆ یەکەم جار ئینتەرنێتی دەوێت) */
(function(){
  var PY='https://cdn.jsdelivr.net/npm/pyodide@314.0.8/', SQ='https://cdn.jsdelivr.net/npm/sql.js@1.17.0/dist/';
  var PYW='var py,ready;onmessage=async function(e){var d=e.data,logs=[];try{if(!ready){ready=(async function(){var m=await import("'+PY+'pyodide.mjs");py=await m.loadPyodide({indexURL:"'+PY+'"})})()}try{await ready}catch(x){postMessage({load:1});return}postMessage({ready:1});'
    +'py.setStdout({batched:function(){}});var g=py.toPy({});g.set("_answers",py.toPy(d.inputs||[]));'
    +'py.runPython("def input(p=\'\'):\\n    if not len(_answers):\\n        raise RuntimeError(\'وەڵامی input() نەدراوە\')\\n    v=_answers.pop(0)\\n    print(str(p)+v)\\n    return v",{globals:g});'
    +'for(var b of d.before||[]){try{await py.runPythonAsync(b,{globals:g})}catch(x){}}g.set("_answers",py.toPy(d.inputs||[]));'
    +'py.setStdout({batched:function(s){logs.push(s)}});py.setStderr({batched:function(s){logs.push(s)}});'
    +'var err="";try{await py.runPythonAsync(d.code,{globals:g})}catch(x){err=String(x.message||x).trim().split("\\n").slice(-1)[0]}'
    +'g.set("out",logs.join("\\n"));var r=d.tests.map(function(t){try{return !err&&!!py.runPython("bool("+t+")",{globals:g})}catch(x){return false}});g.destroy();postMessage({r:r,logs:logs,err:err})}catch(x){postMessage({err:String(x),logs:logs})}}';
  var SQW='var S;onmessage=async function(e){var d=e.data;if(!S){try{importScripts("'+SQ+'sql-wasm.js");S=await initSqlJs({locateFile:function(f){return "'+SQ+'"+f}})}catch(x){S=null;postMessage({load:1});return}}postMessage({ready:1});'
    +'var db=new S.Database(),err="",res=[];(d.before||[]).forEach(function(s){try{db.exec(s)}catch(x){}});'
    +'try{res=db.exec(d.code)}catch(x){err=String(x.message||x)}var last=res[res.length-1];'
    +'var r=d.tests.map(function(t){try{if(err)return false;if(t.out)return !!last&&JSON.stringify(last.values)===JSON.stringify(t.out);var q=db.exec(t.q);return !!(q[0]&&q[0].values[0][0])}catch(x){return false}});db.close();postMessage({r:r,res:res,err:err})}';
  var workers={};
  function run(kind,msg){
    return new Promise(function(ok){
      var w=workers[kind];
      if(w&&w.busy){ok({err:'چاوەڕێ بکە تا کۆدی پێشوو تەواو دەبێت'});return}
      if(!w){ var u=URL.createObjectURL(new Blob([kind==='py'?PYW:SQW],{type:'text/javascript'})); w=workers[kind]=new Worker(u,kind==='py'?{type:'module'}:{}) }
      w.busy=1; var t;
      function stop(v){clearTimeout(t);w.terminate();delete workers[kind];ok(v)}
      function wait(ms,why){clearTimeout(t);t=setTimeout(function(){stop({err:why})},ms)}
      var off='نەتوانرا دابگیرێت. ئینتەرنێتەکەت بپشکنە و دووبارە هەوڵ بدەوە.';
      wait(90000,off);
      w.onmessage=function(e){var d=e.data; if(d.ready){wait(8000,'کۆدەکە نەوەستا (loop ی بێکۆتایی؟)');return} if(d.load){stop({err:off});return} clearTimeout(t);w.busy=0;ok(d)};
      w.onerror=function(e){e.preventDefault();stop({err:e.message||off})};
      w.postMessage(msg);
    });
  }
  window.ZTRun={
    python:function(code,tests,before){
      var inputs=[];
      if(/\binput\s*\(/.test(code)){ var a=window.prompt('کۆدەکە input() ی تێدایە. وەڵامەکان بە کۆما (,) جیا بکەرەوە:',''); if(a!==null) inputs=a.split(/[,،]/).map(function(x){return x.trim()}) }
      return run('py',{code:code,tests:tests||[],before:(before||[]).filter(function(b){return !/\binput\s*\(/.test(b)}),inputs:inputs});
    },
    sql:function(code,tests,before){return run('sql',{code:code,tests:tests||[],before:before||[]})},
    /* ئەنجام بۆ پیشاندان */
    show:function(o){
      var esc=function(s){return String(s===null?'NULL':s).replace(/&/g,'&amp;').replace(/</g,'&lt;')};
      var h=o.logs&&o.logs.length?'<pre>'+esc(o.logs.join('\n'))+'</pre>':'';
      (o.res||[]).forEach(function(t){h+='<div class="tbl"><table><tr>'+t.columns.map(function(c){return '<th>'+esc(c)+'</th>'}).join('')+'</tr>'+t.values.slice(0,50).map(function(r){return '<tr>'+r.map(function(v){return '<td>'+esc(v)+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>'});
      if(o.err) h+='<pre class="err">⚠️ '+esc(o.err)+'</pre>';
      return h||'<p>✔ جێبەجێ کرا (هیچ دەرچوویەک نییە).</p>';
    }
  };
})();
