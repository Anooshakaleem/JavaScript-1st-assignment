let css = document.createElement("style.css");

css.rel = "stylesheet";
css.href = "style.css";

document.head.appendChild(css);

let weather=prompt
("Select a sesaon:\n1. Summer \n2. Winter \n3. Autumn \n4. Spring \n5. Rainy \n6. Windy \n7. Thunderstrom \n8. Foggy \n9. Stormy \n10. Cloudy \n\n Type season name.".toLowerCase());
 if(weather=="winter"){
    document.write(`<section class="wrapper">
      
    <div class="card" data-effect="zoom">
    <button class="card__save  js-save" type="button">
      <i class="fa  fa-bookmark"></i>
     </button>
    <figure  class="card__image">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqNjhViv_w3EenHxcrN0ZK9cBGcorBh6QFET9aSjnNfw&s=10" alt="card wallpapare">
    </figure>
    <div class="card__header">
      <figure class="card__profile">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIRdDA0SeXFjRJwuwvdrKujhIzGrcp_FuzuKZEQKr7Rl_KdYp8xJRUEqy_&s=10" alt="card-dp">
      </figure>
    </div>
    <div class="card__body">
      <h3 class="card__name">Happy Winters!</h3>
      <p class="card__job">Its the Season to Sparkle</p>
      <p class="card__bio"> Eat, Drink and be Cozy</p>
    </div></section>
   `)
   
        
   
 } else if (weather=="summer"){
   document.write(`<section class="wrapper">

  
  <div class="card" data-effect="zoom">
    <button class="card__save  js-save" type="button">
      <i class="fa  fa-bookmark"></i>
     </button>
    <figure  class="card__image">
      <img src="https://i.pinimg.com/originals/aa/62/ee/aa62ee27afb2a97fa4c1f938dd57f78f.gif" alt="card wallpapare">
    </figure>
    <div class="card__header">
      <figure class="card__profile">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSu656S2dTwznrkYsh0EyQo9N6-V0t1voR_Um5V8LA4atRlJunJQ3Y75I8&s=10" alt="card-dp">
      </figure>
    </div>
    <div class="card__body">
      <h3 class="card__name">Sun becomes Angry !</h3>
      <p class="card__job">Its the Season to Sparkle</p>
      <p class="card__bio"> Eat, Drink and be Cozy</p>
    </div></section>
   `)

   
 } else if( weather=="autumn") {
   document.write(`<section class="wrapper" style="">
    <div class="card" data-effect="zoom">
    <button class="card__save  js-save" type="button">
      <i class="fa  fa-bookmark"></i>
     </button>
    <figure  class="card__image">
      <img src="https://i.pinimg.com/originals/b6/cc/22/b6cc22e4bedc74504eb702ca6f3f261b.gif" alt="card wallpapare">
    </figure>
    <div class="card__header">
      <figure class="card__profile">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ__VG8HKCdzU6zGhYseIJtGRO5x1Fh088VHTNlSb_4CntFd6jMA0tlEbE&s=10" alt="card-dp">
      </figure>
    </div>
    <div class="card__body">
      <h3 class="card__name">So innocent!</h3>
      <p class="card__job">Its the Season to Sparkle</p>
      <p class="card__bio"> Eat, Drink and be Cozy</p>
    </div>`)
 }else if( weather=="spring") {
   document.write(`<section class="wrapper"><div class="card" data-effect="zoom">backgroun
    <button class="card__save  js-save" type="button">
      <i class="fa  fa-bookmark"></i>
     </button>
    <figure  class="card__image">
      <img src="https://plus.unsplash.com/premium_photo-1710310835263-e9c4f1c05c1f?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="card wallpapare">
    </figure>
    <div class="card__header">
      <figure class="card__profile">
        <img src="https://static.vecteezy.com/system/resources/previews/038/946/319/large_2x/ai-generated-change-of-seasons-from-winter-to-spring-and-summer-photo.jpg" alt="card-dp">
      </figure>
    </div>
    <div class="card__body">
      <h3 class="card__name">Flowering Start!</h3>
      <p class="card__job">Its the Season to Sparkle</p>
      <p class="card__bio"> Eat, Drink and be Cozy</p>
    </div></section>`)
 }else if( weather=="rainy") {
   document.write(`<section class="wrapper"><div class="card" data-effect="zoom">
    <button class="card__save  js-save" type="button">
      <i class="fa  fa-bookmark"></i>
     </button>
    <figure  class="card__image">
      <img src="https://cdn.pixabay.com/animation/2025/02/20/20/10/20-10-19-416_512.gif" alt="card wallpapare">
    </figure>
    <div class="card__header">
      <figure class="card__profile">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrmTzgDqGndoGOJBkxyuZuQHMHWjJmLrdYe-YdJEvnnId4Xf2r-sLTQmDv&s=10" alt="card-dp">
      </figure>
    </div>
    <div class="card__body">
      <h3 class="card__name">Rain Start!</h3>
      <p class="card__job">Its the Season to Sparkle</p>
      <p class="card__bio"> Eat, Drink and be Cozy</p>
    </div></section>`)
 }else if( weather=="windy") {
   document.write(`<section class="wrapper"><div class="card" data-effect="zoom">
    <button class="card__save  js-save" type="button">
      <i class="fa  fa-bookmark"></i>
     </button>
    <figure  class="card__image">
      <img src="https://i0.wp.com/www.femhack.com/wp-content/uploads/2016/01/grass_wind.gif" alt="card wallpapare">
    </figure>
    <div class="card__header">
      <figure class="card__profile">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJSVKCy3iHRmWL8aWK_nh6Sd3ilupLFjh-2Y7DluolEw&s=10" alt="card-dp">
      </figure>
    </div>
    <div class="card__body">
      <h3 class="card__name">Happy Windy!</h3>
      <p class="card__job">Its the Season to Sparkle</p>
      <p class="card__bio"> Eat, Drink and be Cozy</p>
    </div></section>`)
 }else if( weather=="thunderstrom") {
   document.write(`<section class="wrapper"><div class="card" data-effect="zoom">
    <button class="card__save  js-save" type="button">
      <i class="fa  fa-bookmark"></i>
     </button>
    <figure  class="card__image">
      <img src="https://cdn.pixabay.com/animation/2025/03/20/16/33/16-33-20-645_512.gif" alt="card wallpapare">
    </figure>
    <div class="card__header">
      <figure class="card__profile">
        <img src="https://i.natgeofe.com/n/81c3e627-9445-49fd-88f0-62bdd8d224ae/NationalGeographic_2808201.jpg" alt="card-dp">
      </figure>
    </div>
    <div class="card__body">
      <h3 class="card__name">Be Safe!</h3>
      <p class="card__job">Its the Season to Sparkle</p>
      <p class="card__bio"> Eat, Drink and be Cozy</p>
    </div></section>`)
 }else if( weather=="foggy") {
   document.write(`<section class="wrapper"><div class="card" data-effect="zoom">
    <button class="card__save  js-save" type="button">
      <i class="fa  fa-bookmark"></i>
     </button>
    <figure  class="card__image">
      <img src="https://images.bhaskarassets.com/thumb/730x0/web2images/1884/2026/11/22/gifmagic_site_-_2026-11-16t083827_540_179526838521_1795359347800.gif" alt="card wallpapare">
    </figure>
    <div class="card__header">
      <figure class="card__profile">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoGzS1DB_XUiG1GRQ1PmrondHv1zrrqa6fPjTGjAX7zA&s=10" alt="card-dp">
      </figure>
    </div>
    <div class="card__body">
      <h3 class="card__name">The Foggy Weather!</h3>
      <p class="card__job">Its the Season to Sparkle</p>
      <p class="card__bio"> Eat, Drink and be Cozy</p>
    </div></section>`)
 }else if( weather=="stormy") {
   document.write(`<section class="wrapper"><div class="card" data-effect="zoom">
    <button class="card__save  js-save" type="button">
      <i class="fa  fa-bookmark"></i>
     </button>
    <figure  class="card__image">
      <img src="https://i.pinimg.com/originals/85/0d/a7/850da7feec2600bf92ca01e40350edc6.gif" alt="card wallpapare">
    </figure>
    <div class="card__header">
      <figure class="card__profile">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQlwUzxwTbMj47G6rfVe1UOch_Cgc1XzK7tU_PV0z7Ig&s=10" alt="card-dp">
      </figure>
    </div>
    <div class="card__body">
      <h3 class="card__name">Very Stromy!</h3>
      <p class="card__job">Its the Season to Sparkle</p>
      <p class="card__bio"> Eat, Drink and be Cozy</p>
    </div></section>`)
 }else if( weather=="cloudy") {
   document.write(`<section class="wrapper"><div class="card" data-effect="zoom">
    <button class="card__save  js-save" type="button">
      <i class="fa  fa-bookmark"></i>
     </button>
    <figure  class="card__image">
      <img src="https://i.pinimg.com/originals/aa/dd/7f/aadd7fbddb5e8f5284a21f2f29070b3a.gif" alt="card wallpapare">
    </figure>
    <div class="card__header">
      <figure class="card__profile">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGUlalAcLjplJKlY0Y7YKfw0FdeO01M6jGrLHFq-tR9A&s=10" alt="card-dp">
      </figure>
    </div>
    <div class="card__body">
      <h3 class="card__name">Enjoy Cloudy!</h3>
      <p class="card__job">Its the Season to Sparkle</p>
      <p class="card__bio"> Eat, Drink and be Cozy</p>
    </div></section>
    `)
 }else{
   alert (" please select a valid season");
 }
 
 
 
 
 
  



 