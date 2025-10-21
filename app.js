 const toggle = document.getElementById("menu-toggle");
    const navItems = document.getElementById("nav-items");

    toggle.addEventListener("click", () => {
      navItems.classList.toggle("hidden");
      navItems.classList.toggle("flex");
      navItems.classList.toggle("animate-slide");
    });

reviews = [
{
  rating: 5,
  reviewerComment: 'Sheri was very involved and continuously updated on all the entire process as it went thru. Really helped get us through it!',
  reviewerLocation: "Abuja, Nigeria",
  reviewDate: "DATE: 10/11/2025",
  reviewerName: "Sheri"
},
{
  rating: 5,
  reviewerComment: 'Everyone was  courteous and good customer service. It was like Family looking out for you.!',
  reviewerLocation: "Ibadan, Nigeria",
  reviewDate: "DATE: 10/14/2025",
  reviewerName: "Emmanuel"
},
{
  rating: 5,
  reviewerComment: 'The  advice, communication,  and always  being  available. It  was  a  great  experience and  was  made  very  easy  with  Jacob',
  reviewerLocation: "Lagos, Nigeria",
  reviewDate: "DATE: 1/01/2025",
  reviewerName: "Jacob"
},
{
  rating: 5,
  reviewerComment: 'Cindy was  very knowledgeable and helpful.  She found the best mortgage rate  and  explained the process so I could easily understand.',
  reviewerLocation: "Ibadan, Nigeria",
  reviewDate: "DATE: 5/20/2025",
  reviewerName: "Cindy"
},
{
  rating: 4.5,
  reviewerComment: 'At the end of the day, Frank was able to decisively get me the best rate and answer any questions that I had.',
  reviewerLocation: "Akure, Nigeria",
  reviewDate: "DATE: 10/19/2025",
  reviewerName: "Oluwaseun"
},
{
  rating: 5,
  reviewerComment: 'Excellent and  professional customer service.',
  reviewerLocation: "Abuja, Nigeria",
  reviewDate: "DATE: 9/11/2025",
  reviewerName: "DAVID"
},
{
  rating: 5,
  reviewerComment: 'Tim  and  his  team  were  very  responsive with any  questions we  had  and  got  things  accomplished  in  a  timely  manner.',
  reviewerLocation: "Ekiti, Nigeria",
  reviewDate: "DATE: 06/14/2025",
  reviewerName: "Tim"
},
{
  rating: 4,
  reviewerComment: 'There were many ups and downs and changes. Monica was great at "rolling with the punches" and explaining things. She was very patient.',
  reviewerLocation: "Akure, Nigeria",
  reviewDate: "DATE: 04/07/2025",
  reviewerName: "Ashley"
},
{
  rating: 3,
  reviewerComment: 'Easy communication and effort with completing documentation.',
  reviewerLocation: "Osun, Nigeria",
  reviewDate: "DATE: 02/22/2025",
  reviewerName: "Jonathan"
}
]


const slideContainer = document.querySelector("#slide-container");

// Create a single fragment (better performance)
const fragment = document.createDocumentFragment();

reviews.forEach(review => {
  const card = document.createElement("div");
  card.className = "review-card snap-center min-w-[300px] bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-transform duration-300 hover:scale-105";

  // Create stars
  const stars = "★".repeat(Math.floor(review.rating)) + (review.rating % 1 ? "☆" : "");

  card.innerHTML = `
    <div class="text-yellow-500 text-lg font-bold mb-2">${stars}</div>
    <p class="text-gray-700 italic mb-3">"${review.reviewerComment}"</p>
    <h1 class="script-h1 text-2xl">${review.reviewerName}</h1>
    <p class="text-sm text-gray-500">${review.reviewDate}</p>
    <p class="text-sm text-green-700 font-semibold">${review.reviewerLocation}</p>
  `;

  fragment.appendChild(card);
});

slideContainer.appendChild(fragment);

let scrollPos = 0;
setInterval(() => {
  scrollPos += 320;
  if (scrollPos > slideContainer.scrollWidth - slideContainer.clientWidth) {
    scrollPos = 0;
  }
  slideContainer.scrollTo({ left: scrollPos, behavior: "smooth" });
}, 4000);



const getStarted = document.getElementById("getStarted");


getStarted.addEventListener("click", () =>{
  window.location.href = "./get-started.html"
})