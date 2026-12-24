(function(){
  // Footer year
  document.querySelectorAll("[data-year]").forEach(function(el){el.textContent=new Date().getFullYear();});

  // Mobile menu
  var btn=document.querySelector(".menu-btn"),nav=document.querySelector(".nav-wrap");
  if(btn&&nav){btn.addEventListener("click",function(){
    var open=nav.classList.toggle("open");
    btn.setAttribute("aria-expanded",open);
  });}

  // Scroll reveal
  var items=document.querySelectorAll(".reveal");
  if(!("IntersectionObserver" in window)){items.forEach(function(el){el.classList.add("in");});return;}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});
  },{threshold:.15});
  items.forEach(function(el){io.observe(el);});
})();
