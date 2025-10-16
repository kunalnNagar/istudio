const nav_bar = document.querySelector("header");

window.addEventListener( "scroll" , ()=>{
    if(window.scrollY > 50){
        nav_bar.classList.add("header-scroll");
    }else{
        nav_bar.classList.remove("header-scroll");
    }
})

if(document.querySelector(".hero-slider")){
    const slider = document.querySelector(".hero-slides");
    const slide = document.querySelectorAll(".hero-slide");
    let index = 0;
    const pagination = document.querySelector(".pagination");


    slide.forEach((_,i)=> {
        const dot = document.createElement("span");
        dot.classList.add("dot");
        if(i == 0) dot.classList.add("dot-active");
        dot.addEventListener( "click", ()=> slides(i));
        pagination.appendChild(dot);
    });

    const dots = document.querySelectorAll(".dot")

    function slides(n){
        index = (n)%slide.length;
        slider.style.transform = `translateX(-${index*100}%)`;
        updatedots();
    }


    function updatedots(){
        dots.forEach( dot => dot.classList.remove("dot-active"));
        dots[index].classList.add("dot-active");
    }
    setInterval( ()=>{
        
    slides(index+1);
    },3000);

}



if(document.querySelector(".testimonial")){
    const testimonial = document.querySelectorAll(".testimonial-slide");
    let index_test = 0;

    
    function testmonialsSlide(){
        testimonial.forEach( test => test.classList.remove("testimonial-slide-active"));
        testimonial[index_test].classList.add("testimonial-slide-active");
    }
    setInterval( ()=>{
        index_test = (index_test+1) % testimonial.length;
        testmonialsSlide();
    }, 3000);

}


const bar = document.querySelector(".bar");
const nav = document.querySelector(".nav");
const bar_icon = document.querySelector(".bar span i");

bar.addEventListener( "click", ()=>{
    nav.classList.toggle("nav-active");
    if (nav.classList.contains("nav-active")){
    bar_icon.style.transform = "rotate(270deg)";
}else{
    bar_icon.style.transform = "rotate(0deg)";
}
})


