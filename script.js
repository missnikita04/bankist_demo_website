

'use strict';


///////////////////////////////////////
// Modal window
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');

const btnScrollTo=document.querySelector('.btn--scroll-to');
const section1=document.querySelector('#section--1');
const nav=document.querySelector('.nav');
 //section---2
const tabs =document.querySelectorAll('.operations__tab');
const tabsContainer =document.querySelector('.operations__tab-container');
const tabsContent=document.querySelectorAll('.operations__content');






const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

btnsOpenModal.forEach(btn=>btn.addEventListener('click',openModal));
// for (let i = 0; i < btnsOpenModal.length; i++)
//   btnsOpenModal[i].addEventListener('click', openModal);

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

// /======================note=====================/
//dom conatines methdo and properrty that we use to interact with the dom tree
//like queryselector,addEventListerner innerHTML , textContent or createElement method and children property
//dom have diff type of node eg some are html element but some are just text
//each node in js is represent as object


//objects get some special propeerty such as text content and child node,parent node,clone node
//nodes are in diff type like
 //-----[------/
 //we dont create eventtarget manually
 //EventTarget->adEventListner(), removeEventListner()-->>>Node--->>window
 //it is parent of all thats why using the inheritance//
 //  we use addEvenetListner in  any type of dom bcoz it is available in parent node 

 //[eventarget=>>node----->element-->>text---->document---->comment]

// element(innerhtml,classlist, append , close, querySelector),  each eleemnt are called node or object 
//element---->HTMLElement--------->(htmlButtonElement,HTMLDivElement)
// text=><p>...</p> p is also a node, 
// comments=<--comments----->

// document->querySelector,getELementById (these are avaialable in both docuent and element type node)
// Window ->this .is global object and lots of method and property,many unrealted to Dom
 //-----]-----//

// these are the type of node



// -------------Selecting, Creating and Deleting Elements-------------------//
////198

//------------Selecting Element----
// console.log(document.documentElement);   //it show entire html elemt
// console.log(document.head);   //it show entire head elemt
// console.log(document.body);   //it show entire body elemt
// const header=document.querySelector('.header');
// // const allSections=document.querySelectorAll('.section');
// // console.log(allSections);

// // const section=document.getElementById('#section--1');
// // const allbtn =document.getElementsByTagName('button');
// // console.log(section);
// // console.log(allbtn);
// // console.log(document.getElementsByClassName('btn'));

// //---------Creating and Inserting Element

// const message=document.createElement('div');
// message.classList.add('cookie--message');
// // msg.textContent='we use cookies for uncovereed functionality';
// message.innerHTML=' we use cookies for uncovereed functionality  <button class="btn btn--close--cookies">Got it</button>'
// header.prepend(message); ///adding in top of header
// // header.append(message);  //adding in last element in header
// // header.prepend(message.cloneNode(true)); ///it can help to append the node in both places in the and and top of header

// // header.before(message);  //before header element
// // header.after(message);  //after header element
// // header.before(message.cloneNode(true)); ///it can help to add the node in both places in the before  and after  header


// ///----------DELETE Element
// const cookies=document.querySelector('.btn--close--cookies')
// cookies.addEventListener('click',function(){
//   // message.remove();
//   //2.
//   message.parentElement.removeChild(message);
// });

// /styles attributes and clasess/
// //----Styles---------//
// //these are the inline style
// message.style.backgroundColor='orange';
// message.style.width='120%';
// message.style.opacity='50%';
// message.style.cursor='point';
// //for custom property we cant use above styel pattern we have to use setProperty method
// document.documentElement.style.setProperty('--color-primary','red');  //it change the color of all root property that have --color-primary

// //----Attributes-------------//
// //src,alt,class,id,href...... are attributes

// const logo=document.querySelector('.nav__logo');
// console.log(logo.alt); //access alt msg of this class
// console.log(logo.src);  //access src of class .nav__logo
// console.log(logo.className);

// //non-standard
// console.log(logo.designer);

// const link=document.querySelector('.twitter-link');
// console.log(link.href);
// console.log(link.getAttribute('href'));


// //-----Data Attributes------------//
// //when we need to store data in user interface we use it
// console.log(logo.dataset.versionNumber)   ///they are always stored in the dataset objecct


// //--------Classes----/
// //c class  j class
// logo.classList.add('c','j');
// logo.classList.remove('c','j');
// logo.classList.toggle('c','j');
// logo.classList.contains('c');

// //dont use bcoz this will override all the classes 
// logo.className='nikita';

// /types of event and event handler/
// //201
// //event is a signle that is genrated by dom node
// //click ,mouse,hover ....

// const h1=document.querySelector('h1');

// const alertH1=function () { 
// alert('addeventListner great!!');

// // h1.removeEventListener('mouseenter', alertH1);

//  }

// h1.addEventListener('mouseenter',alertH1);

// setTimeout(()=>h1.removeEventListener('mouseenter', alertH1),2000);



// //second way of doing the event listen
// //  h1.onmouseenter=function (e) { 
// //   alert('mouseEnter!!');

// //  }

// /Bubbling and Capturing/   
// //its not use in this time
// //not all type event do have  b and c some are right of their target ele 
// //but most event do capture and bubble

// //202(see img)

// //capturing ----root to target node   
// //after done the work 
// //bubbling ------again target to root (travel only by parent el not by sibling )

// //events can only happens in target and bubbling phase

// //click or any event not generated in target element
// //event is generates at the top of the root of document
// //then 
// // Capturing Phase happen  where event travel down form the root to target elemnt
// //  (travel every single parent of target element)
// //like body -> section->h1 ->p- >target el (link)
// //then target phase
// //  happes and wait to happend certain event as soon the event occur the attached fun()
// //after reaching target 

// //event travel all way up to the document 
// //called bubbling phase

// //203 //
// ///practice
// //in this we select 3 class 
// //

// const randomInt=(min,max)=>
//   Math.floor(Math.random() * (max-min+1) * min);

// //rgb(0,255,255)  throgh the randint they gemnerate random number and make a color like(2,45,12) ,(3,67,98) any random color
// //according to caprturing and bubbling color was assing by target to parent
// //nav__link---> nav__links---->nav   (assign color child to parent)
// const randomColor=()=>`rgb(

// ${randomInt(0,0)},
// ${randomInt(10,255)},
// ${randomInt(20,255)})`;
// console.log(randomColor(10,40));

// document.querySelector('.nav__link').addEventListener('click',function(e){
//  this.style.backgroundColor=randomColor();
//  console.log('LINK',e.target,e.currentTarget);

//  //stop eventPropogation
// //  e.stopPropagation();
// })
// document.querySelector('.nav__links').addEventListener('click',function(e){
//  this.style.backgroundColor=randomColor();
//  console.log('CONTAINER',e.target,e.currentTarget);

// //  e.stopPropagation();

// })
// document.querySelector('.nav').addEventListener('click',function(e){
//  this.style.backgroundColor=randomColor();
//  console.log('NAV',e.target,e.currentTarget);

//   //stop eventPropogation
// //  e.stopPropagation();


// })
// ;

// /DOM Traversing/
// //DT is walking through dom
// //we can select el based on other el
// //sometime we dont know dom structure at run time so in case we need to dom traversing

// const H1=document.querySelector('h1');
// //-------------------------------Going downwords child
// //note:1,2
// //1.child highlight should work no matter how deep is form h1 parent
// //2.if there is any child of highligh that cant be select bcoz thats not the h1s child 
// console.log(h1.querySelectorAll('.highlight'));
// //some time we need to access direct child elemtn so here it is
// console.log(h1.childNodes);   //text,comment,span ,br
// console.log(h1.children);    //spam:highligh ,br
// h1.firstElementChild.style.color='white';
// h1.lastElementChild.style.color='red';


// /closest/ //it is same as querySelector 
// //QS find the childrem now how it deep\
// // closest find parent no matter how far up in  dom tree

// //-----============================-Going upwords parent
// //selecting parent\
// console.log(h1.parentNode);    //getting node just above
// console.log(h1.parentElement);   //getting same as abovve


// //some time we need to parent el thats far away from dom tree
// h1.closest('.header').style.background='var(--gradient-secondary)';



// //------------------Going sideWays siblings
// //we can only access direct sibling
// console.log(h1.previousElementSibling)  //null/
// console.log(h1.nextElementSibling);   //h4

// console.log(h1.previousSibling)   //#text
// console.log(h1.nextSibling);     //#text
/the intersection observe API/;
//209
//this api allow us to observe chnages to way certain target el intersect other el
//or intersects the viewport

//1. create neww intersection server
// const obsCallback=function(entries,observer){    //entrie are threshold
// entries.forEach(entry=> {
//   console.log(entry);
// })


// } //fun
// const obsOption={
//   root:null,   //
//   threshold:0.1  //10%    //% of intersection at whcih observer callback will be called


// };  //object
// const observer =new IntersectionObserver(obsCallback,obsCallback);
// observer.observe(section1);


/Life cycle dom event/
//215
//this event does not wait for img and other external resource to load
document.addEventListener('DOMContentLoaded', function (e) { 
  console.log('htmlparse and dom trree')
 })

 //when the complete page has finish loading this event get fired
 window.addEventListener('load',function (e) {
console.log('page fullly loaded');
   });

   ///created immediately before user is about to leave a page
   //like after click cross button brwoser ask to user to if they 100% sure
// window.addEventListener('beforeunload' ,function(e){
// e.preventDefault();  
// console.log(e)
// e.returnValue='';
// })

/efficient script loading : defer and async/













// /implementation/

// getBoundingClientRect(); -->to visible the viewport(details)
btnScrollTo.addEventListener('click',function(e){
      const s1coords=section1.getBoundingClientRect();
      console.log(s1coords);
      console.log(e.target.getBoundingClientRect());

      //current scroll position
      // pageXOffset,pageYOffset are deprecated plz use use scrollX scrollY 

      console.log('Current scroll (X/Y)',window.pageXOffset,window.pageYOffset);     //current scroll(x/y) 0(verticle}),90 (horizontal)
      //if we are on the top and most left the value will be zero

////find height and width 
      console.log('height/width of viewport',
        document.documentElement.clientHeight,
        document.documentElement.clientWidth
      )    //height/width of viewport 614 373  //if we chnage like streih and scrinkk the website the value will dynamilcaly chnage

      
    

// /SCROLLING/
//using old school type
//by manually calc all these value

//scrollTo is global fun in window obj
// window.scrollTo(
//   s1coords.left+window.pageXOffset,  ///the window scroll according to x(left) value and y(top) value
//   s1coords.top+window.pageYOffset
// );
// window.scrollTo({
//    left: s1coords.left+window.pageXOffset,  ///the window scroll according to x(left) value and y(top) value
//    top: s1coords.top+window.pageYOffset,
//   behavior: 'smooth',  ///property for smooth scroling
// }
// )

//modern way

section1.scrollIntoView({behavior: 'smooth'})


});

/Page Navigation/   //event deelegation
//204
// document.querySelectorAll('.nav__link').forEach(function(el){
//   el.addEventListener('click',function(e){
//     e.preventDefault();
//     const id=this.getAttribute('href');
//     document.querySelector(id).scrollIntoView({behavior: 'smooth'});

//   })
// })

//-----------Using event delegation--------------
//start
//in evenmt delegation we use event bubble up by putting even listner on a common parent of all elemnet

//1. add event listner to common parent el
//2. determine what el originated the event
document.querySelector('.nav__links').addEventListener('click', function (e) {
  // console.log(e.target) //use to find in which el event we generate

  //MATCHING STRATEGY

  if(e.target.classList.contains('nav__link')){
     e.preventDefault();
    const id=e.target.getAttribute('href');
    document.querySelector(id).scrollIntoView({behavior: 'smooth'});
  }

    });
//END

/building tabbed component/
//--------------start-----------------//
//--------------End---------------------//
//addding event to every tabs is not good so we use looping to traverse all the tabs but it is also bad 
///then we use event delegation
// tabs.forEach(t => t.addEventListener('click', function(e){
// console.log('123');
// }) )
//-----using event delegation
//selecting the parent el to all button

tabsContainer.addEventListener('click',function(e){
  //work on matching strategy
  const clicked=e.target.closest('.operations__tab');   //we use closest bcoz in but tab conatainer we have 2 child el
  console.log(clicked);

  //guard class
   if(!clicked) return;

   //remove active classes for both classes
  tabs.forEach(t => t.classList.remove('operations__tab--active'));
  //for content remove if one is showing
  tabsContent.forEach(c => c.classList.remove('operations__content--active'));

     //active tab remove
  //ignore the click we have null area of tab container
  clicked.classList.add('operations__tab--active');

  //activate content area
   //give the tab number in which we wants to move
  document.querySelector(`.operations__content--${clicked.dataset.tab}`).classList.add('operations__content--active');



});

/menu fade animationEvent/
const handleHover=function(e){
    if (e.target.classList.contains('nav__link')) {
    const link=e.target;
    const siblings=link.closest('.nav').querySelectorAll('.nav__link');

    //for logo
    const logo=link.closest('nav').querySelector('img');

    siblings.forEach(el=>{
      //if curr el is not a sibling itself
      if(el !==link){
        el.style.opacity=this;  //this is here opacity we use bind method in which this keyword is ==curr target here target is opacity value
      }
      
    })
    logo.style.opacity=this;

  }


}

// nav.addEventListener('mouseover',function(e){
//   handleHover(e,0.5);
// })
// nav.addEventListener('mouseout',function(e){
//     handleHover(e,1);
// })
//above code look little bit ugly so we use bind method
//passing argument into handler
nav.addEventListener('mouseover', handleHover.bind(0.5));
nav.addEventListener('mouseout', handleHover.bind(1));

/Sticky Navigation : the scroll event/;
//208
  
//not good solution
// const initialCords=section1.getBoundingClientRect();
// console.log(initialCords);
// window.addEventListener('scroll',function(){
//   console.log(window.scrollY);

//   if(window.scrollY>initialCords) 
//    nav.classList.add('sticky');
//   else nav.classList.remove('sticky');
// } )

//better way
/the intersection observe API/
//209
//this api allow us to observe chnages to way certain target el intersect other el
//or intersects the viewport

// //1. create neww intersection server
// const obsCallback=function(entries,observer){    //entrie are threshold
// entries.forEach(entry=> {
//   console.log(entry);
// })


// } //fun
// const obsOption={
//   root:null,   //
//   threshold:0.1  //10%    //% of intersection at whcih observer callback will be called


// };  //object
// const observer =new IntersectionObserver(obsCallback,obsCallback);
// observer.observe(section1);

const header=document.querySelector('.header');
const navHeight=nav.getBoundingClientRect().height;

//creatre fun in  which we have functionality
const stickyNav=function(entries){
  const [entry]=entries;
  if(!entry.isIntersecting) 
     nav.classList.add('sticky');
else{nav.classList.remove('sticky');}}
const headerObserver=new IntersectionObserver(stickyNav,{
  root:null, //we want entire viewpoert
  threshold:0,   //section----2 strt point
  // rootMargin:'-90px',   //mean the header stop in section----1 at 90% of viewport
rootMargin: `-${navHeight}px`,
});
headerObserver.observe(header);

/Reveal section/
const allsections=document.querySelectorAll('.section');
const RevealSection=function(entries, observer){
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    entry.target.classList.remove('section--hidden');
    observer.unobserve(entry.target);
  });
};

const sectionObserver=new IntersectionObserver(RevealSection,{
  root:null,
  threshold:0.15  //15%
});
  //here we have to observe all the section thats why we use loop
  allsections.forEach(function (section) {
  sectionObserver.observe(section);
  // section.classList.add('section--hidden');

    });

/LAZY Loading Image/
//212

const imgTarget=document.querySelectorAll('img[data-src]')  //selecting high px img

const loading=function (entries,observer) {
  const [entry]=entries;
  // console.log(entry);

  if(!entry.isIntersecting) return;
  //replace the src img to data-src img
  entry.target.src=entry.target.dataset.src;

  entry.target.addEventListener('load', function () {
    entry.target.classList.remove('lazy-img');
  });
  observer.unobserve(entry.target);
  };

const imgObserver=new IntersectionObserver(loading,{
  root:null,
   threshold: 0,
   rootMargin:'-200px',


})

imgTarget.forEach(img=>{
imgObserver.observe(img);
});


/Slider component/

// Slider
const slider = function () {
  const slides = document.querySelectorAll('.slide');
  const btnLeft = document.querySelector('.slider__btn--left');
  const btnRight = document.querySelector('.slider__btn--right');
  const dotContainer = document.querySelector('.dots');

  let curSlide = 0;
  const maxSlide = slides.length;

  // Functions
  const createDots = function () {
    slides.forEach(function (_, i) {
      dotContainer.insertAdjacentHTML(
        'beforeend',
        `<button class="dots__dot" data-slide="${i}"></button>`
      );
    });
  };

  const activateDot = function (slide) {
    document
      .querySelectorAll('.dots__dot')
      .forEach(dot => dot.classList.remove('dots__dot--active'));

    document
      .querySelector(`.dots__dot[data-slide="${slide}"]`)
      .classList.add('dots__dot--active');
  };

  const goToSlide = function (slide) {
    slides.forEach(
      (s, i) => (s.style.transform = `translateX(${100 * (i - slide)}%)`)
    );
  };

  // Next slide
  const nextSlide = function () {
    if (curSlide === maxSlide - 1) {
      curSlide = 0;
    } else {
      curSlide++;
    }

    goToSlide(curSlide);
    activateDot(curSlide);
  };

  const prevSlide = function () {
    if (curSlide === 0) {
      curSlide = maxSlide - 1;
    } else {
      curSlide--;
    }
    goToSlide(curSlide);
    activateDot(curSlide);
  };

  const init = function () {
    goToSlide(0);
    createDots();

    activateDot(0);
  };
  init();

  // Event handlers
  btnRight.addEventListener('click', nextSlide);
  btnLeft.addEventListener('click', prevSlide);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') prevSlide();
    e.key === 'ArrowRight' && nextSlide();
  });

  dotContainer.addEventListener('click', function (e) {
    if (e.target.classList.contains('dots__dot')) {
      // BUG in v2: This way, we're not keeping track of the current slide when clicking on a slide
      // const { slide } = e.target.dataset;

      curSlide = Number(e.target.dataset.slide);
      goToSlide(curSlide);
      activateDot(curSlide);
    }
  });
};
slider();

