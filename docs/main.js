'use strict'
const choices=document.querySelectorAll('[data-view]')
const shot=document.querySelector('#shot')
choices.forEach(button=>button.addEventListener('click',()=>{
  for(const item of choices){
    const selected=item===button
    item.setAttribute('aria-expanded',String(selected))
    document.getElementById(item.getAttribute('aria-controls')).hidden=!selected
  }
  shot.src='assets/'+button.dataset.view+'.jpg'
  shot.alt=button.textContent.trim()+' в Galaxias'
}))
const modal=document.querySelector('dialog')
document.querySelector('.screen').addEventListener('click',()=>{
  const zoom=modal.querySelector('img')
  zoom.src=shot.src;zoom.alt=shot.alt
  modal.showModal()
})
modal.addEventListener('click',()=>modal.close())

const audition=document.querySelector('#audition')
let orbit
function updateButton(){
  const on=!!orbit&&!orbit.paused
  audition.textContent=on?'Пауза':'Послушать «Орбиту»'
  audition.setAttribute('aria-pressed',String(on))
}
audition.addEventListener('click',async()=>{
  if(!orbit){
    orbit=new Audio('assets/orbit.ogg')
    orbit.volume=.2
    orbit.addEventListener('ended',updateButton)
  }
  try{
    if(orbit.paused)await orbit.play()
    else orbit.pause()
    updateButton()
  }catch{audition.textContent='Не удалось запустить звук'}
})
choices.forEach(btn=>btn.addEventListener('click',()=>{
  if(btn.dataset.view!=='audio'){orbit?.pause();updateButton()}
}))
