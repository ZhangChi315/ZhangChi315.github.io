document.querySelectorAll('#filter button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('#filter button').forEach(x=>x.setAttribute('aria-pressed',x===b))
 document.querySelectorAll('article').forEach(x=>x.hidden=b.textContent!=='All'&&b.textContent!==x.dataset.year)
})
document.querySelectorAll('.cite').forEach(b=>b.onclick=()=>{
 const block=document.getElementById(b.getAttribute('aria-controls'))
 block.hidden=!block.hidden
 b.setAttribute('aria-expanded',!block.hidden)
})
document.querySelectorAll('.copy').forEach(b=>b.onclick=async()=>{
 const pre=b.parentNode.querySelector('pre')
 try{await navigator.clipboard.writeText(pre.textContent);b.textContent='Copied'}
 catch{getSelection().selectAllChildren(pre);b.textContent='Text selected'}
 setTimeout(()=>b.textContent='Copy',2100)
})
