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
const stars=document.getElementById('star-count')
if(stars){
 const buttons=document.querySelectorAll('.switcher button')
 buttons.forEach(button=>button.onclick=()=>{
  buttons.forEach(other=>{
   other.setAttribute('aria-pressed',String(other===button))
   document.getElementById(other.getAttribute('aria-controls')).hidden=other!==button
  })
 })
 const updateStars=async()=>{
  try{
   const response=await fetch('https://api.github.com/repos/BIT-DataLab/Edit-Banana',{referrerPolicy:'no-referrer',credentials:'omit'})
   if(!response.ok)return
   const {stargazers_count:n}=await response.json()
   if(Number.isSafeInteger(n)&&n>=0)stars.textContent=n.toLocaleString('en-US')
  }catch{}
 }
 if(document.readyState==='complete')updateStars()
 else window.addEventListener('load',updateStars,{once:true})
}
