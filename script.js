
//typewriter.js implemetation
var typewriterElement = document.getElementById("typewriter");

var typewriter = new Typewriter(typewriterElement, {
  loop: true,
  delay: 75,
});
typewriter
  .typeString("Coding")
  .pauseFor(1500)
  .deleteAll()
  .typeString("Designing")
  .pauseFor(1500)
  .deleteAll()
  .typeString("Football")
  .pauseFor(1500)
  .deleteAll()
  .start();



//functional navbar
const menuIcon = document.getElementById("menu-icon");
const navbarMobile = document.getElementById("navbar-mobile");
menuIcon.addEventListener('click',()=>{
  if(navbarMobile.classList.contains('hidden')){
    navbarMobile.classList.remove('hidden')
    navbarMobile.classList.add('flex','flex-col','justify-evenly','items-center','gap-2')
  }
  else{
    navbarMobile.classList.add('hidden')

  }

  menuIcon.classList.toggle('bx-x')
})


///showing education skills and experience
const btns = document.querySelectorAll(".btn");
const cards = document.querySelectorAll(".card");
btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    cards.forEach((card) => card.classList.add("hidden"));

    const targetId = btn.getAttribute("data-card");

    document.getElementById(targetId).classList.remove("hidden");
  });
});


// Handle form submission
document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  if (!name || !email || !message) {
    alert("Please fill in all the fields.");
    return;
  }
  console.log("Form submitted:", { name, email, message });
  e.target.reset();
});

//to show the active portion 
const links=document.querySelectorAll(".nav-link");
links.forEach((link)=>{
  link.addEventListener("click",()=>{
    links.forEach((lnk)=>lnk.classList.remove('text-sky-300','border-b-2','border-sky-300'))
    link.classList.add('text-sky-300','border-b-2','border-sky-300')
  })
})
