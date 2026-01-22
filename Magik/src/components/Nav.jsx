import { useState } from 'react'
// import reactLogo from './assets/react.svg'
import CloudImage from  './images/IMG_7377.JPG'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faArrowRight, faCartShopping, faSearch, faUser } from '@fortawesome/free-solid-svg-icons'
import { faInstagram, faTiktok } from '@fortawesome/free-brands-svg-icons';
import { faTwitter } from '@fortawesome/free-brands-svg-icons/faTwitter';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons/faWhatsapp';


function Nav (){
    return(
        <>
        <p className='bg-red-500 align-middle flex justify-center  text-2xl text-white'>Nationwide Delivery!</p>

        <nav className='bg-white shadow-2xl drop-shadow-white/50 h-19 w-full py-1 flex justify-items-stretch'>
        
            <img className='h-4 w-1.5'  src="/Magik/src/assets/IMG_7377.JPG" alt="" />
            <ul className=' text-xl mx-1.5 gap-3 flex justify-items-start align-middle'>
                <li> <a className='hover:shadow-lg shadow-red-400 hover:text-2xl hover:duration-300' href="">Home</a> </li>
                <li> <a className='hover:shadow-lg shadow-red-400 hover:duration-300' href="">Categories</a></li>
                <li> <a className='hover:shadow-lg shadow-red-400 hover:duration-300' href="">About</a></li>
                <li> <a className='hover:shadow-lg shadow-red-400 hover:duration-300' href="">Shopping</a> </li>
                <li> <a className='hover:shadow-lg shadow-red-400 hover:duration-300' href="">Refunds</a> </li>
                <li> <a className='hover:shadow-lg shadow-red-400 hover:duration-300' href="">Trackorder</a></li>
                <li> <a className='hover:shadow-lg shadow-red-400 hover:duration-300' href="">Help</a></li>
                <div className='flex mt-2.5 ml-170'>
           <FontAwesomeIcon icon={faInstagram}/>
           <FontAwesomeIcon icon={faTiktok}/>
           <FontAwesomeIcon icon={faTwitter}/>
           <FontAwesomeIcon icon={faWhatsapp}/>
                </div>

<button id="dropdownDefaultButton" data-dropdown-toggle="dropdown" class="text-black bg-blue-white hover:bg-white focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5   py-2.5 text-center inline-flex items-center dark:bg-white dark:hover:bg-white dark:focus:ring-white" type="button"> English(US) <svg class="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4"/>
</svg>
</button>


<div id="dropdown" class="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700">
    <ul class="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
      <li>
        <a href="#" class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">English(UK)</a>
      </li>
     
    </ul>
</div>
<button id="dropdownDefaultButton" data-dropdown-toggle="dropdown" class="text-black bg-blue-white hover:bg-white focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:bg-white dark:hover:bg-white dark:focus:ring-white" type="button"> English(US) <svg class="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4"/>
</svg>
</button>


<div id="dropdown" class="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700">
    <ul class="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
      <li>
        <a href="#" class="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">English(UK)</a>
      </li>
     
    </ul>
</div>




            </ul>

        </nav>
        <hr />
        <div className='bg-white shadow-white/60 flex justify-evenly content-evenly   text-2xl mt-1.5 h-14 w-full'>
            <ul className='flex gap-7.5'>
                <li>Gift for women</li>
                <li>Gift for men</li>
                <li>Baloon & cake</li>
                <li>flower & baloom</li>
                <li>Other gift ideas</li>
            </ul>
            <div className='flex gap-2.5 mt-2.5' >
                <FontAwesomeIcon icon={faUser}/>
                <FontAwesomeIcon icon={faSearch}/>
                <FontAwesomeIcon icon={faCartShopping}/>


            </div>
            <hr />
        </div>
        {/* <div >
          <img  className='h-220 w-full mt'  src="/lover.jpg" alt="" 
          style={{
            // marginTop:-10,
          }}
          />

        </div> */}
       
       
        <div  className=''
        
        style={{
              width: "100vw",
             height: "800px",
            //  backgroundImage: `url("/lover.jpg")`
             backgroundSize: "contain",
             backgroundRepeat: 'no-repeat',
             backgroundPosition:'cover',
             
             }}
          
              >
                <div>
          <img  className='h-220 w-full mt'  src="/lover.jpg" alt=""  style={{marginTop:'-20%', height:'80vh'}} />
                </div>

                <div className='' style={{position:'absolute', top:'40%', left:'36%'　}}>
        <p className='text-3xl text-white pt-10'>Share your love with gift that <br /> express your deepest emotion </p>
         <button className=' bg-white drop-shadow-red-900 mt-25 gap-7 font-serif h-13 hover:opacity-70  text-1xl text-black w-50 rounded-3xl'>Gift for women</button>
         .
         <button className='  bg-white shadow-red-800 border-red-600 hover:border-red-600 hover:opacity-70 h-13 text-1xl w-50 rounded-3xl'>Gift for men</button>


                </div>

        </div>

        <div className='  h-40  w-40 flex flex-col  justify-center items-center ml-180'>
            <h1 >Birthday Gifts</h1>

            <div className='flex mt-4'>
                <FontAwesomeIcon className='mt-3.5' icon={faArrowLeft}/>  <div className='bg-purple-700 text-black h-8 w-8 text-center mt-1.5 rounded-2xl text-2xl'>
                    1

                </div>
                <FontAwesomeIcon className='mt-3.5' icon={faArrowRight}/>



            </div>

            <button className='w-39 rounded-4xl h-10 shadow-2xl mt-6 shadow-black border-4 border-red-700 bg-red-600 text-white text-xl'>VIEW ALL</button>

        </div>
        <div>
        </div>
        <div className='  h-40  w-40 flex flex-col  justify-center items-center ml-180 mt-5'>
            <h1 className='text-xl '>Customers Favorite</h1>

            <div className='flex mt-4'>
                <FontAwesomeIcon className='mt-3.5' icon={faArrowLeft}/>  <div className='bg-purple-700 text-black h-8 w-8 text-center mt-1.5 rounded-2xl text-2xl'>
                    1

                </div>
                <FontAwesomeIcon className='mt-3.5' icon={faArrowRight}/>



            </div>
            <h1  className='text-2xl'>Flowers</h1>

            
        </div>
        
        <div className='  h-40  w-40 flex flex-col  justify-center items-center ml-180 mt-5'>

            <div className='flex mt-4'>
                <FontAwesomeIcon className='mt-3.5' icon={faArrowLeft}/>  <div className='bg-purple-700 text-black h-8 w-8 text-center mt-1.5 rounded-2xl text-2xl'>
                    1

                </div>
                <FontAwesomeIcon className='mt-3.5' icon={faArrowRight}/>



            </div>
            <h1  className='text-2xl mt-4.5'>Proposals</h1>

            
        </div>

       


        <div class="bg-gray-100 text-gray-800 font-sans">
  <div class="text-center py-10">
    <h1 class="text-3xl font-semibold mb-10">Find The Perfect Gift</h1>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-6 max-w-7xl mx-auto">
      
      <div class="bg-white rounded-lg p-5 shadow-md flex flex-col items-center">
        <img src="./images/IMG_7377.JPG" alt="Birthday Gifts" class="h-40 mb-4" />
        <h2 class="text-lg font-bold mb-2">Birthday Gifts</h2>
        <p class="text-sm text-gray-600 mb-4 text-center">
          Perfect gifts for birthdays to make your loved ones feel special.
        </p>
        <button class="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded">
          SHOP NOW
        </button>
      </div>

      <div class="bg-white rounded-lg p-5 shadow-md flex flex-col items-center">
        <img src="./images/IMG_7377.JPG" alt="Anniversary Gifts" class="h-40 mb-4" />
        <h2 class="text-lg font-bold mb-2">Anniversary Gifts</h2>
        <p class="text-sm text-gray-600 mb-4 text-center">
          Celebrate love with thoughtful gifts for anniversaries.
        </p>
        <button class="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded">
          SHOP NOW
        </button>
      </div>

      <div class="bg-white rounded-lg p-5 shadow-md flex flex-col items-center">
        <img src="./images/IMG_7377.JPG" alt="Wedding Gifts" class="h-40 mb-4" />
        <h2 class="text-lg font-bold mb-2">Wedding Gifts</h2>
        <p class="text-sm text-gray-600 mb-4 text-center">
          Explore a variety of gifts for weddings to delight the newlyweds.
        </p>
        <button class="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded">
          SHOP NOW
        </button>
      </div>

      <div class="bg-white rounded-lg p-5 shadow-md flex flex-col items-center">
        <img src="./images/IMG_7377.JPG" alt="Graduation Gifts" class="h-40 mb-4" />
        <h2 class="text-lg font-bold mb-2">Graduation Gifts</h2>
        <p class="text-sm text-gray-600 mb-4 text-center">
          Commemorate achievements with memorable graduation gifts.
        </p>
        <button class="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded">
          SHOP NOW
        </button>
      </div>

    </div>
  </div>
</div>


<div class="bg-gray-100">

  <div class="max-w-7xl mx-auto py-10 px-4">
    <div class="flex flex-col md:flex-row bg-white rounded-lg shadow-lg overflow-hidden">
      
      <div class="md:w-1/2">
        <img src="/lover.jpg" alt="Woman with cash tower and bouquet" class="w-full h-full object-cover"/>
      </div>
      
      <div class="md:w-1/2 p-8 flex flex-col justify-center">
        <h2 class="text-xl font-semibold mb-2">Reviews</h2>
        <p class="text-gray-600 mb-4">Why order with magikworld01..!!</p>

        <div class="flex items-center text-yellow-500 mb-2">
          <span class="text-2xl mr-2">★★★★★</span>
          <span class="text-gray-800 font-semibold">Excellent+</span>
        </div>

        <p class="text-gray-700 text-sm mb-4">
          Exceptional variety, quick delivery, and delightful packaging. This gift website offers perfect presents for any occasion. Highly recommended!
        </p>

        <div class="flex items-center gap-3 mb-6">
          <div class="bg-black text-white p-2 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none"
                 viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round"
                    d="M5.121 17.804A9.042 9.042 0 0112 15c2.136 0 4.095.747 5.592 1.988M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <p class="font-semibold text-sm">solohitech</p>
            <p class="text-xs text-gray-500">Lagos, Abuja</p>
          </div>
        </div>

        <p class="mb-4 text-gray-800 font-medium">Surprise a loved one today</p>
        <button class="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-5 rounded">
          ORDER NOW
        </button>
      </div>

    </div>
  </div>

</div>

<footer class="bg-red-600 text-white px-6 py-12">
  <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
    
    <div>
      <h3 class="font-bold text-lg mb-2">Magik World</h3>
      <p class="text-sm">
        Your one-stop shop for meaningful gifts that create lasting memories.
        Celebrate every occasion with us!
      </p>
      <p class="text-xs mt-4">© 2025 Magik World. All rights reserved.</p>

      <div class="flex gap-2 mt-4 flex-wrap">
        <img src="https://img.icons8.com/color/48/mastercard-logo.png" class="h-8" alt="Mastercard" />
        <img src="https://img.icons8.com/color/48/paypal.png" class="h-8" alt="PayPal" />
        <img src="https://img.icons8.com/color/48/visa.png" class="h-8" alt="Visa" />
        <img src="https://seeklogo.com/images/P/paystack-logo-A1DB1E3D05-seeklogo.com.png" class="h-8" alt="Paystack" />
      </div>
    </div>

    <div>
      <h3 class="font-bold text-lg mb-2">Quick Links</h3>
      <ul class="text-sm space-y-1">
        <li><a href="#" class="hover:underline">Home</a></li>
        <li><a href="#" class="hover:underline">About Us</a></li>
        <li><a href="#" class="hover:underline">Shop</a></li>
        <li><a href="#" class="hover:underline">Contact</a></li>
      </ul>
    </div>

    <div>
      <h3 class="font-bold text-lg mb-2">Office Locations</h3>
      <p class="text-sm"><strong>Lagos:</strong> No 7b Ogunsiji Close, Allen Avenue, Ikeja Lagos</p>
      <p class="text-sm mt-2"><strong>Abuja:</strong> No 83 Kafe Garden Estate, Life Camp Abuja</p>
      <p class="text-sm"><strong>Abuja:</strong> Cherries Hyper Market, H Medix, Gimbiya Area 11, Abuja</p>
      <p class="text-sm mt-2"><strong>Osun State:</strong> OAU Campus Gate Market, Ile Ife, Osun State</p>
    </div>

    <div>
      <h3 class="font-bold text-lg mb-2">Contact Us</h3>
      <p class="text-sm">Phone:</p>
      <ul class="text-sm">
        <li>+2347031994159</li>
        <li>+2348111999226</li>
        <li>+2349132216481</li>
        <li>+2349037584071</li>
      </ul>
      <p class="text-sm mt-2">Email:</p>
      <p class="text-sm">Hours: Mon – Fri, 9am – 6pm</p>
    </div>

  </div>

  <div class="max-w-7xl mx-auto mt-12 border-t border-red-400 pt-6 flex flex-col md:flex-row justify-between items-center">
    
    <div class="mb-4 md:mb-0">
      <h4 class="font-semibold text-sm mb-2">Follow Us</h4>
      <div class="flex space-x-4">
        <a href="#"><img src="https://img.icons8.com/ios-filled/24/ffffff/facebook-new.png" alt="Facebook" /></a>
        <a href="#"><img src="https://img.icons8.com/ios-filled/24/ffffff/twitter.png" alt="Twitter" /></a>
        <a href="#"><img src="https://img.icons8.com/ios-filled/24/ffffff/instagram-new.png" alt="Instagram" /></a>
        <a href="#"><img src="https://img.icons8.com/ios-filled/24/ffffff/linkedin.png" alt="LinkedIn" /></a>
      </div>
    </div>

    <div class="w-full md:w-1/2">
      <h4 class="font-semibold text-sm mb-2">Join Our Newsletter</h4>
      <p class="text-sm mb-2">Sign up to receive updates, exclusive offers, and more.</p>
      <form class="flex">
        <input type="email" placeholder="Email Address" class="w-full px-3 py-2 rounded-l text-gray-800" />
        <button type="submit" class="bg-white text-red-600 px-4 py-2 rounded-r font-semibold">SUBSCRIBE</button>
      </form>
    </div>

  </div>
</footer>

        



        
        </>

    );
}
export default Nav;