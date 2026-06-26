// 1. Dynamic Data Structure for your actual images
const galleryData = [
    // Nature
    { src: 'assets/images/nature/nature-cover.jpg', category: 'nature', title: 'Nature Cover' },
    ...Array.from({length: 5}, (_, i) => ({ src: `assets/images/nature/cover-${i+1}.jpg`, category: 'nature', title: `Nature Shot ${i+1}` })),
    
   // ... كود الطبيعة والمنتجات اللي فوق خله زي ما هو ...

// Coffee (Skipping missing images 4, 5, 6)
{ src: 'assets/images/coffee/coffee-cover.jpg', category: 'coffee', title: 'Coffee Cover' },
...Array.from({length: 16}, (_, i) => {
    const num = i + 1;
    // تخطي الأرقام 4 و 5 و 6
    if (num === 4 || num === 5 || num === 6) return null;
    return { src: `assets/images/coffee/coffee-${num}.jpg`, category: 'coffee', title: `Coffee Essence ${num}` };
}).filter(item => item !== null), // مسح القيم الفارغة من المصفوفة

 
    // Products
    { src: 'assets/images/products/products-cover.jpg', category: 'products', title: 'Products Cover' },
    ...Array.from({length: 16}, (_, i) => ({ src: `assets/images/products/products-${i+1}.jpg`, category: 'products', title: `Product Detail ${i+1}` })),
        
    // Weddings
    { src: 'assets/images/weddings/wedding-cover.jpg', category: 'weddings', title: 'Wedding Cover' },
    ...Array.from({length: 21}, (_, i) => ({ src: `assets/images/weddings/wedding-${i+1}.jpg`, category: 'weddings', title: `Wedding Moment ${i+1}` }))
];

const galleryGrid = document.getElementById('gallery-grid');
let currentFilteredImages = [];
let currentLightboxIndex = 0;

// 2. Render Gallery Function
function renderGallery(filter = 'all') {
    galleryGrid.innerHTML = '';
    // Filter data
    currentFilteredImages = filter === 'all' ? galleryData : galleryData.filter(img => img.category === filter);
    
    // Inject items into DOM via Loop
    currentFilteredImages.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = `gallery-item ${item.category}`;
        itemDiv.innerHTML = `
            <img src="${item.src}" alt="${item.title}" loading="lazy">
            <div class="item-overlay">
                <h3>${item.title}</h3>
                <p>${item.category.replace('-', ' ')}</p>
            </div>
        `;
        // Click to open lightbox
        itemDiv.addEventListener('click', () => openLightbox(index));
        galleryGrid.appendChild(itemDiv);
    });
}

// 3. Category Filter Navigation Control
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterButtons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderGallery(e.target.getAttribute('data-filter'));
    });
});

// 4. Lightbox Modal Logic with Category Isolation
const lightbox = document.getElementById('lightbox-modal');
const lightboxImg = document.getElementById('lightbox-img');

function openLightbox(index) {
    currentLightboxIndex = index;
    lightboxImg.src = currentFilteredImages[currentLightboxIndex].src;
    lightbox.classList.add('visible');
}

document.getElementById('lightbox-close').addEventListener('click', () => lightbox.classList.remove('visible'));

function navigateLightbox(direction) {
    currentLightboxIndex += direction;
    if (currentLightboxIndex >= currentFilteredImages.length) currentLightboxIndex = 0;
    if (currentLightboxIndex < 0) currentLightboxIndex = currentFilteredImages.length - 1;
    lightboxImg.src = currentFilteredImages[currentLightboxIndex].src;
}

document.getElementById('lightbox-next').addEventListener('click', () => navigateLightbox(1));
document.getElementById('lightbox-prev').addEventListener('click', () => navigateLightbox(-1));

// Close on overlay click
lightbox.addEventListener('click', (e) => {
    if(e.target === lightbox) lightbox.classList.remove('visible');
});

// Initial Boot
renderGallery('all');