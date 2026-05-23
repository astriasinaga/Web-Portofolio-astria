const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

/* MOBILE MENU */

if(menuBtn && navLinks){

  menuBtn.addEventListener('click', () => {

    navLinks.classList.toggle('active');

  });

}


/* BUTTON ANIMATION */

const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {

  button.addEventListener('mouseenter', () => {

    button.style.transform =
    'translateY(-5px) scale(1.03)';

  });

  button.addEventListener('mouseleave', () => {

    button.style.transform =
    'translateY(0px) scale(1)';

  });

});


/* CARD HOVER EFFECT */

const cards = document.querySelectorAll('.card');

cards.forEach(card => {

  card.addEventListener('mouseenter', () => {

    card.style.transform =
    'translateY(-10px)';

    card.style.boxShadow =
    '0 20px 40px rgba(124,125,249,0.15)';

  });

  card.addEventListener('mouseleave', () => {

    card.style.transform =
    'translateY(0px)';

    card.style.boxShadow =
    '0 15px 30px rgba(0,0,0,0.05)';

  });

});


/* PROFILE FLOATING EFFECT */

const profile =
document.querySelector('.profile-wrapper');

if(profile){

  let floating = 0;

  setInterval(() => {

    floating += 0.02;

    profile.style.transform =
    `translateY(${Math.sin(floating) * 10}px)`;

  }, 16);

}


/* NAVBAR SHADOW */

window.addEventListener('scroll', () => {

  const navbar =
  document.querySelector('.navbar');

  if(!navbar) return;

  if(window.scrollY > 30){

    navbar.style.boxShadow =
    '0 10px 35px rgba(0,0,0,0.08)';

    navbar.style.background =
    'rgba(255,255,255,0.85)';

  }

  else{

    navbar.style.boxShadow =
    '0 10px 30px rgba(0,0,0,0.05)';

    navbar.style.background =
    'rgba(255,255,255,0.75)';

  }

});


/* SKILL ICON EFFECT */

const skillIcons =
document.querySelectorAll('.skill-icon');

skillIcons.forEach(icon => {

  icon.addEventListener('mouseenter', () => {

    icon.style.transform =
    'translateY(-8px) scale(1.08) rotate(3deg)';

  });

  icon.addEventListener('mouseleave', () => {

    icon.style.transform =
    'translateY(0px) scale(1) rotate(0deg)';

  });

});


/* SOCIAL ICON EFFECT */

const socialIcons =
document.querySelectorAll('.social-section a');

socialIcons.forEach(icon => {

  icon.addEventListener('mouseenter', () => {

    icon.style.transform =
    'translateY(-8px) scale(1.1)';

  });

  icon.addEventListener('mouseleave', () => {

    icon.style.transform =
    'translateY(0px) scale(1)';

  });

});


/* TYPING EFFECT */

const roles = [

  "Data Analyst",
  "Python Developer",
  "UI Designer",
  "QA Tester",
  "Data Science Enthusiast"

];

let roleIndex = 0;
let charIndex = 0;

const roleText =
document.querySelector('.hero-left h3');

if(roleText){

  roleText.textContent = "";

  function typeEffect(){

    if(charIndex < roles[roleIndex].length){

      roleText.textContent +=
      roles[roleIndex].charAt(charIndex);

      charIndex++;

      setTimeout(typeEffect, 80);

    }

    else{

      setTimeout(eraseEffect, 1800);

    }

  }

  function eraseEffect(){

    if(charIndex > 0){

      roleText.textContent =
      roles[roleIndex].substring(0, charIndex - 1);

      charIndex--;

      setTimeout(eraseEffect, 40);

    }

    else{

      roleIndex++;

      if(roleIndex >= roles.length){

        roleIndex = 0;

      }

      setTimeout(typeEffect, 300);

    }

  }

  typeEffect();

}


/* SCROLL APPEAR */

const observer =
new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      entry.target.style.opacity = "1";

      entry.target.style.transform =
      "translateY(0px)";

    }

  });

},{
  threshold:0.2
});


cards.forEach(card => {

  card.style.opacity = "0";

  card.style.transform =
  "translateY(40px)";

  card.style.transition =
  "all 0.8s ease";

  observer.observe(card);

});