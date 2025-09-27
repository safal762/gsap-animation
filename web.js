function anipag1(){
    var c=gsap.timeline();

c.from("nav h1,nav h4,nav button",{
    y:-40,
    opacity:0,
    duration:0.5,
    stagger:0.1,
})

c.from(".left h1 , .left p , .left button",{
    x:-700,
    duration:1,
    opacity:0,
    stagger:0.6,
})



c.from(".right1 img",{
    x:700,
    opacity:0,
    duration:1
},"-=2")

c.from(".bottom img",{
    y:30,
    opacity:0,
    duration:1,
})

}
anipag1();

var f=gsap.timeline({
   scrollTrigger:{
    trigger:"pag2",
    scroller:"body",
    scrub: 1,
   }
})

f.from(".head h1 , .head p",{
    y:-100,
    opacity:-2,
    duration:5,
})

f.from(".l1",{
    x:-700,
    opacity:0,
    duration:4,
})

f.from(".r1",{
    x:700,
    opacity:0,
    duration:4,
},"-=3")

f.from(".l2",{
    x:-700,
    opacity:0,
    duration:4
})

f.from(".r2",{
    x:700,
    opacity:0,
    duration:4
},"-=3")