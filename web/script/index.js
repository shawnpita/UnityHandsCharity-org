const slides = [
  {
    headline: "Spreeding Hope",
    subheading: "We raise stories that the world too often ignores.",
    image: "../../images/UNI5528160.JPG.webp"
  },
  {
    headline: "Reaching BrokenHearts",
    subheading: "A mobile classroom reaches its 100th child.",
    image: "../../images/Screenshot (6).png"
  },
  {
    headline: "Unity in Action",
    subheading: "Together we create hope through compassion.",
    image: "../../images/charity hands.jpg"
  },
  {
    headline: "Ophans with a  Dream",
    subheading: "Youth activists in Kenya inspire global change.",
    image: "../../images/UNI5528160.JPG.webp"
  },
  {
    headline: "Give a Hand",
    subheading: "Every donation makes a difference in someone’s life.",
    image: "../../images/Give a hand!.jpg"
  }
];

let index = 0;
const h1 = document.getElementById("hero-slide");

// Add a container for headline + subheading
const textBox = document.createElement("div");
textBox.classList.add("hero-text-box");
h1.appendChild(textBox);

let blobImage = document.createElement("img");
blobImage.classList.add("irregular-image");
h1.appendChild(blobImage);

// Preload images
const preloadImages = slides.map(slide => {
  return new Promise(resolve => {
    const img = new Image();
    img.src = slide.image;
    img.onload = resolve;
  });
});

function updateSlide() {
  const current = slides[index];

  // IMAGE LOGIC
  if (blobImage) {
    const oldImage = blobImage;
    oldImage.classList.remove("show");
    oldImage.classList.add("hide");
    oldImage.addEventListener("animationend", () => {
      oldImage.remove();
    }, { once: true });
  }

  blobImage = document.createElement("img");
  blobImage.classList.add("irregular-image", "show");
  blobImage.src = current.image;
  h1.appendChild(blobImage);

  // TEXT LOGIC
  textBox.innerHTML = `
    <h2 class="hero-headline">${current.headline}</h2>
    <p class="hero-subheading">${current.subheading}</p>
  `;
  textBox.classList.remove("show");
  void textBox.offsetWidth; // restart animation
  textBox.classList.add("show");

  index = (index + 1) % slides.length;
}

Promise.all(preloadImages).then(() => {
  updateSlide();
  setInterval(updateSlide, 50000);
});

// Counter Animation Code
document.addEventListener('DOMContentLoaded', function() {
  // Set the target values for the counters
  const targetValues = [12500, 3500, 480, 42];
  const duration = 2000;
  const frameDuration = 1000 / 60; // 60fps
  const totalFrames = Math.round(duration / frameDuration);
  
  const counters = [
    document.getElementById('stat1'),
    document.getElementById('stat2'),
    document.getElementById('stat3'),
    document.getElementById('stat4')
  ];
  
  // Check if all counter elements exist
  if (counters.some(counter => !counter)) {
    console.error("One or more counter elements not found");
    return;
  }
  
  let hasAnimated = false;
  
  function animateCounters() {
    if (hasAnimated) return;
    
    hasAnimated = true;
    
    counters.forEach((counter, index) => {
      let frame = 0;
      const target = targetValues[index];
      
      const counterInterval = setInterval(() => {
        frame++;
        
        // Ease out function for smooth deceleration
        const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
        const currentValue = Math.round(target * progress);
        
        counter.textContent = currentValue.toLocaleString();
        
        if (frame === totalFrames) {
          clearInterval(counterInterval);
          counter.textContent = target.toLocaleString(); // Ensure final value is exact
        }
      }, frameDuration);
    });
  }
  
  // Improved viewport detection with threshold
  function isInViewport(element, threshold = 0.5) {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    
    // Calculate visible height of element
    const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
    
    // Check if at least 'threshold' percent of element is visible
    return visibleHeight >= rect.height * threshold;
  }
  
  // Check on scroll and on load
  function checkIfInView() {
    const statsSection = document.querySelector('.stats-container-HPK');
    if (statsSection && isInViewport(statsSection, 0.3)) {
      animateCounters();
      window.removeEventListener('scroll', checkIfInView);
    }
  }
  
  // Add event listeners
  window.addEventListener('scroll', checkIfInView);
  window.addEventListener('load', checkIfInView);
  
  // Initial check
  setTimeout(checkIfInView, 100);
});

 // Review data
        const reviews = [
            {
                name: "James",
                username: "@james",
                body: "I'm at a loss for words. This is amazing. I love it.",
                img: "../../images/Screenshot (6).png"
            },
            {
                name: "Sarah",
                username: "@sarah",
                body: "This product changed my life. Highly recommend!",
                img: "../../images/Life picture.jpg"
            },
            {
                name: "Michael",
                username: "@michael",
                body: "Excellent quality and fast shipping. Will buy again.",
                img: "../../images/Give a hand!.jpg"
            },
            {
                name: "Emily",
                username: "@emily",
                body: "Beautiful design and very functional. Perfect!",
                img: "../../images/UNI5528160.JPG.webp"
            },
            {
                name: "David",
                username: "@david",
                body: "Exceeded my expectations in every way possible.",
                img: "../../images/The Worst Mistake You Don’t Know You’re Making.jpg"
            },
            {
        name: "James",
        username: "@james",
        body: "I'm at a loss for words. This is amazing. I love it.",
        img: "../../images/Screenshot (6).png"
    },
    {
        name: "Sarah",
        username: "@sarah",
        body: "This product changed my life. Highly recommend!",
        img: "../../images/Life picture.jpg"
    },
    {
        name: "Michael",
        username: "@michael",
        body: "Excellent quality and fast shipping. Will buy again.",
        img: "../../images/Give a hand!.jpg"
    },
    {
        name: "Emily",
        username: "@emily",
        body: "Beautiful design and very functional. Perfect!",
        img: "../../images/UNI5528160.JPG.webp"
    },
    {
        name: "David",
        username: "@david",
        body: "Exceeded my expectations in every way possible.",
        img: "../../images/The Worst Mistake You Don't Know You're Making.jpg"
    }
        ];

        // Create two rows of reviews
        const firstRow = reviews.slice(0, 3);
        const secondRow = reviews.slice(2, 5);

        // Function to create a review card
        function createReviewCard(review) {
            return `
                <div class="review-card-slbm" style="background-image: url('${review.img}');">
                    <div class="review-header-slbm">
                        <img class="avatar-slbm" src="${review.img}" alt="${review.name}" width="32" height="32">
                        <div class="user-info-slbm">
                            <div class="user-name-slbm">${review.name}</div>
                            <div class="user-handle-slbm">${review.username}</div>
                        </div>
                    </div>
                    <blockquote class="review-content-slbm">${review.body}</blockquote>
                </div>
            `;
        }

        // Render the marquees
        function renderMarquees() {
            const firstRowContainer = document.querySelector('.marquee-wrapper-slbm:not(.reverse-slbm)');
            const secondRowContainer = document.querySelector('.marquee-wrapper-slbm.reverse-slbm');
            
            firstRowContainer.innerHTML = firstRow.map(review => createReviewCard(review)).join('');
            secondRowContainer.innerHTML = secondRow.map(review => createReviewCard(review)).join('');
            
            // Duplicate content for seamless looping
            firstRowContainer.innerHTML += firstRow.map(review => createReviewCard(review)).join('');
            secondRowContainer.innerHTML += secondRow.map(review => createReviewCard(review)).join('');
        }

       
      
        // Initialize when DOM is loaded
        document.addEventListener('DOMContentLoaded', () => {
            renderMarquees();
            setupThemeToggle();
            
           
            
            // Watch for theme changes
            const observer = new MutationObserver(updateGradientColors);
            observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
            
            // Initial update
            updateGradientColors();
        });

          document.addEventListener('DOMContentLoaded', function() {
            const candle1LeftEye = document.querySelector('.ANM-candle1__eye--left');
            const candle1RightEye = document.querySelector('.ANM-candle1__eye--right');
            const candle2LeftEye = document.querySelector('.ANM-candle2__eye--left');
            const candle2RightEye = document.querySelector('.ANM-candle2__eye--right');
            
            document.addEventListener('mousemove', function(e) {
                const mouseX = e.clientX;
                const mouseY = e.clientY;
                
                // Get positions of the candles
                const candle1Rect = document.querySelector('.ANM-candle1').getBoundingClientRect();
                const candle2Rect = document.querySelector('.ANM-candle2').getBoundingClientRect();
                
                // Calculate eye positions for candle 1
                const candle1CenterX = candle1Rect.left + candle1Rect.width / 2;
                const candle1CenterY = candle1Rect.top + candle1Rect.height / 2;
                
                // Calculate eye positions for candle 2
                const candle2CenterX = candle2Rect.left + candle2Rect.width / 2;
                const candle2CenterY = candle2Rect.top + candle2Rect.height / 2;
                
                // Calculate angle for candle 1 eyes
                const angle1 = Math.atan2(mouseY - candle1CenterY, mouseX - candle1CenterX);
                const distance1 = Math.min(2, Math.sqrt(
                    Math.pow(mouseX - candle1CenterX, 2) + 
                    Math.pow(mouseY - candle1CenterY, 2)
                ) / 100);
                
                // Calculate angle for candle 2 eyes
                const angle2 = Math.atan2(mouseY - candle2CenterY, mouseX - candle2CenterX);
                const distance2 = Math.min(2, Math.sqrt(
                    Math.pow(mouseX - candle2CenterX, 2) + 
                    Math.pow(mouseY - candle2CenterY, 2)
                ) / 100);
                
                // Move candle 1 eyes
                candle1LeftEye.style.transform = `translate(${Math.cos(angle1) * distance1}px, ${Math.sin(angle1) * distance1}px)`;
                candle1RightEye.style.transform = `translate(${Math.cos(angle1) * distance1}px, ${Math.sin(angle1) * distance1}px)`;
                
                // Move candle 2 eyes
                candle2LeftEye.style.transform = `translate(${Math.cos(angle2) * distance2}px, ${Math.sin(angle2) * distance2}px)`;
                candle2RightEye.style.transform = `translate(${Math.cos(angle2) * distance2}px, ${Math.sin(angle2) * distance2}px)`;
            });
        });
        // Event data (in a real app, this would come from a database)
        const eventsCTM = {
            1: {
                title: "First School Built",
                description: "We established our very first elementary school in a remote rural area where children previously had to walk hours to reach the nearest school. This marked the beginning of our commitment to education accessibility.",
                impact: "250 children enrolled in first year, with attendance rates increasing by 75%",
                year: "2010",
                category: "Education"
            },
            2: {
                title: "Digital Learning Initiative",
                description: "Recognizing the digital divide in education, we launched this initiative to provide tablets, digital content, and internet access to schools in underserved communities.",
                impact: "3,000+ students gained access to digital learning resources across 15 schools",
                year: "2012-2014",
                category: "Education"
            },
            16: {
                title: "Microfinance Program",
                description: "Our microfinance initiative provided small business loans and financial training to aspiring entrepreneurs who lacked access to traditional banking services.",
                impact: "$2M in small business loans disbursed, creating 1,500+ sustainable livelihoods",
                year: "2010-2013",
                category: "Poverty Relief"
            },
            27: {
                title: "Pandemic Response",
                description: "During the global COVID-19 pandemic, we mobilized our resources to provide emergency relief including food supplies, medical equipment, and sanitation materials to vulnerable communities.",
                impact: "Distributed essential supplies to 50,000 families across 5 regions",
                year: "2020-2022",
                category: "Emergency Response"
            },
            28: {
                title: "Future: Disaster Preparedness",
                description: "Building on our emergency response experience, we're establishing regional centers equipped with supplies, trained personnel, and communication systems to respond faster to future disasters.",
                impact: "Aiming to reduce emergency response time by 60% and reach 100,000 people annually",
                year: "2025 (Target)",
                category: "Emergency Response"
            }
        };
        
        // Event modal functionality
        const eventModalCTM = document.getElementById('event-modal-CTM');
        const closeModalCTM = document.getElementById('close-modal-CTM');
        const modalTitleCTM = document.getElementById('modal-title-CTM');
        const modalDescriptionCTM = document.getElementById('modal-description-CTM');
        const modalImpactCTM = document.getElementById('modal-impact-CTM');
        const modalYearCTM = document.getElementById('modal-year-CTM');
        const donateBtnCTM = document.getElementById('donate-btn-CTM');
        
        // Add click event to all event details
        document.querySelectorAll('.details-CTM').forEach(detail => {
            detail.addEventListener('click', function() {
                const eventId = this.getAttribute('data-event-id');
                if (eventsCTM[eventId]) {
                    const event = eventsCTM[eventId];
                    modalTitleCTM.textContent = event.title;
                    modalDescriptionCTM.innerHTML = `<p class="p-CTM">${event.description}</p>`;
                    modalImpactCTM.innerHTML = `<p class="p-CTM"><strong>Impact:</strong> ${event.impact}</p>`;
                    modalYearCTM.innerHTML = `<p class="p-CTM"><strong>Year:</strong> ${event.year}</p>`;
                    modalYearCTM.innerHTML += `<p class="p-CTM"><strong>Category:</strong> ${event.category}</p>`;
                    
                    donateBtnCTM.onclick = function() {
                        alert(`Thank you for your interest in supporting our ${event.category} initiatives! In a real application, this would redirect to a donation page.`);
                    };
                    
                    eventModalCTM.style.display = 'flex';
                }
            });
        });
        
        // Close modal when X is clicked
        closeModalCTM.addEventListener('click', function() {
            eventModalCTM.style.display = 'none';
        });
        
        // Close modal when clicking outside
        window.addEventListener('click', function(event) {
            if (event.target === eventModalCTM) {
                eventModalCTM.style.display = 'none';
            }
        });
        
        // Calendar navigation buttons - synchronized scrolling
        const btnRCTM = document.querySelector('.btn-right-CTM');
        const btnLCTM = document.querySelector('.btn-left-CTM');
        const tracksCTM = document.querySelector('.tracks-CTM');
        const headersCTM = document.querySelector('.scroller-CTM');
        
        // Calculate scroll amount based on visible width
        function getScrollAmountCTM() {
            return tracksCTM.clientWidth * 0.7; // Scroll 70% of visible area
        }
        
        btnRCTM.addEventListener('click', _ => {
            const scrollAmount = getScrollAmountCTM();
            tracksCTM.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
            headersCTM.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
        
        btnLCTM.addEventListener('click', _ => {
            const scrollAmount = getScrollAmountCTM();
            tracksCTM.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
            headersCTM.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });
        
        // Sticky header reveal on scroll
        let observerCTM = new IntersectionObserver(entries => {
            if (!entries[0].isIntersecting) {
                document.body.classList.add("reveal-CTM");
            } else {
                document.body.classList.remove("reveal-CTM");
            }
        });
        observerCTM.observe(document.querySelector("#top-of-site-pixel-anchor-CTM"));
