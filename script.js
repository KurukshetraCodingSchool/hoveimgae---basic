let hello1 =  document.querySelector("#hello1")
let hello2 =  document.querySelector("#hello2")
let hello3 =  document.querySelector("#hello3")
let hello4 =  document.querySelector("#hello4")
let hello5 =  document.querySelector("#hello5")
let image1 = document.querySelector('#img1')
let image2 = document.querySelector('#img2')
let image3 = document.querySelector('#img3')
let image4 = document.querySelector('#img4')
let image5 = document.querySelector('#img5')

hello1.addEventListener('mousemove',(dets)=>{
image1.style.left = dets.x+"px"
image1.style.top  = dets.y+"px"

})


hello1.addEventListener('mouseleave',()=>{
image1.style.opacity = 0
})


hello1.addEventListener('mouseenter',()=>{
image1.style.opacity = 1
})

hello2.addEventListener('mousemove',(dets)=>{
image2.style.left = dets.x +"px" 
image2.style.top  = dets.y - 180 +"px"

})


hello2.addEventListener('mouseleave',()=>{
image2.style.opacity = 0
})


hello2.addEventListener('mouseenter',()=>{
image2.style.opacity = 1
})
hello3.addEventListener('mousemove',(dets)=>{
image3.style.left = dets.x+"px"
image3.style.top  = dets.y - 300 +"px"
})


hello3.addEventListener('mouseleave',()=>{
image3.style.opacity = 0
})


hello3.addEventListener('mouseenter',()=>{
image3.style.opacity = 1
})
hello4.addEventListener('mousemove',(dets)=>{
image4.style.left = dets.x+"px"
image4.style.top  = dets.y - 395+"px"
})


hello4.addEventListener('mouseleave',()=>{
image4.style.opacity = 0
})


hello4.addEventListener('mouseenter',()=>{
image4.style.opacity = 1
})

hello5.addEventListener('mousemove',(dets)=>{
image5.style.left = dets.x+"px"
image5.style.top  = dets.y - 550+"px"
})


hello5.addEventListener('mouseleave',()=>{
image5.style.opacity = 0
})


hello5.addEventListener('mouseenter',()=>{
image5.style.opacity = 1
})
