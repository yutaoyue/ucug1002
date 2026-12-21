// Filter box for the reading list. The list is complete without it.
(function(){
  var q=document.getElementById('q'); if(!q) return;
  document.querySelector('.find').hidden=false;
  var li=[].slice.call(document.querySelectorAll('#reading .refs li')), gr=[].slice.call(document.querySelectorAll('#reading .rg')), c=document.getElementById('cnt');
  function run(){
    var w=q.value.toLowerCase().split(/\s+/).filter(Boolean), n=0;
    li.forEach(function(x){var t=x.textContent.toLowerCase(), ok=w.every(function(k){return t.indexOf(k)>=0}); x.hidden=!ok; if(ok)n++;});
    gr.forEach(function(g){g.hidden=!g.querySelector('.refs li:not([hidden])')});
    c.textContent=w.length?(n+' of '+li.length+' items'):(li.length+' items');
  }
  q.addEventListener('input',run); run();
})();
