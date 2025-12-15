// Image Gallery Data
const galleryImages = [
    {
        id: 1,
        src: "./",
        title: "Mountain Sunrise",
        description: "A breathtaking view of the mountains at sunrise with vibrant colors painting the sky.",
        category: "nature",
        camera: "Canon EOS R5",
        date: "June 2023"
    },
    {
        id: 2,
        src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        title: "Urban Lights",
        description: "The city comes alive at night with neon lights reflecting on wet pavement.",
        category: "urban",
        camera: "Sony A7III",
        date: "May 2023"
    },
    {
        id: 3,
        src: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        title: "Majestic Lion",
        description: "Close-up portrait of a lion in its natural habitat, showcasing its powerful presence.",
        category: "wildlife",
        camera: "Nikon D850",
        date: "April 2023"
    },
    {
        id: 4,
        src: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w-1200&q=80",
        title: "Portrait of Joy",
        description: "Natural light portrait capturing genuine emotion and personality.",
        category: "portrait",
        camera: "Fujifilm X-T4",
        date: "March 2023"
    },
    {
        id: 5,
        src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        title: "Northern Lights Dance",
        description: "The aurora borealis illuminates the night sky in vibrant green hues.",
        category: "nature",
        camera: "Sony A7S III",
        date: "February 2023"
    },
    {
        id: 6,
        src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        title: "Parisian Streets",
        description: "Charming streets of Paris with classic architecture and cozy cafes.",
        category: "travel",
        camera: "Leica Q2",
        date: "January 2023"
    },
    {
        id: 7,
        src: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        title: "Abstract Colors",
        description: "Vibrant abstract composition created with oil paints and digital manipulation.",
        category: "abstract",
        camera: "Mixed Media",
        date: "December 2022"
    },
    {
        id: 8,
        src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        title: "Tropical Hummingbird",
        description: "Macro shot of a hummingbird feeding on tropical flowers.",
        category: "macro",
        camera: "Canon EOS R5 + 100mm Macro",
        date: "November 2022"
    },
    {
        id: 9,
        src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        title: "Forest Serenity",
        description: "Sunlight filtering through dense forest canopy creating magical light beams.",
        category: "nature",
        camera: "Nikon Z7",
        date: "October 2022"
    },
    {
        id: 10,
        src: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        title: "City Architecture",
        description: "Modern architectural lines and geometric patterns in urban environment.",
        category: "urban",
        camera: "Sony A7R IV",
        date: "September 2022"
    },
    {
        id: 11,
        src: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        title: "Elephant Family",
        description: "African elephant family crossing the savanna during golden hour.",
        category: "wildlife",
        camera: "Canon EOS R3",
        date: "August 2022"
    },
    {
        id: 12,
        src: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        title: "Tropical Paradise",
        description: "Crystal clear waters and white sandy beaches of a tropical island.",
        category: "travel",
        camera: "DJI Mavic 3",
        date: "July 2022"
    },
    {
        id: 13,
        src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        title: "Winter Forest",
        description: "Snow-covered pine trees in a quiet winter forest landscape.",
        category: "nature",
        camera: "Fujifilm GFX 100S",
        date: "June 2022"
    },
    {
        id: 14,
        src: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        title: "Jazz Portrait",
        description: "Character portrait of a jazz musician with dramatic lighting.",
        category: "portrait",
        camera: "Sony A7III",
        date: "May 2022"
    },
    {
        id: 15,
        src: "https://images.unsplash.com/photo-1559827291-72ee739d0d9a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        title: "Colorful Macros",
        description: "Extreme macro photography of colorful abstract patterns.",
        category: "macro",
        camera: "Canon MP-E 65mm",
        date: "April 2022"
    },
    {
        id: 16,
        src: "https://images.unsplash.com/photo-1543857778-c4a1a569e388?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        title: "Cathedral Details",
        description: "Intricate architectural details of a historic European cathedral.",
        category: "urban",
        camera: "Nikon Z6",
        date: "March 2022"
    }
];

// DOM Elements
const gallery = document.getElementById('image-gallery');
const filterButtons = document.querySelectorAll('.filter-btn');
const effectButtons = document.querySelectorAll('.effect-btn');
const viewButtons = document.querySelectorAll('.view-btn');
const searchInput = document.getElementById('search-input');
const loadMoreBtn = document.getElementById('load-more-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxDescription = document.getElementById('lightbox-description');
const lightboxCamera = document.getElementById('lightbox-camera');
const lightboxDate = document.getElementById('lightbox-date');
const lightboxCategory = document.getElementById('lightbox-category');
const lightboxClose = document.getElementById('lightbox-close');
const prevImageBtn = document.getElementById('prev-image');
const nextImageBtn = document.getElementById('next-image');
const currentIndexElement = document.getElementById('current-index');
const totalImagesElement = document.getElementById('total-images');
const noResultsElement = document.getElementById('no-results');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// State variables
let currentCategory = 'all';
let currentEffect = 'normal';
let currentView = 'grid';
let currentSearch = '';
let displayedImages = 8;
let currentLightboxIndex = 0;
let filteredImages = [];

// Initialize the gallery
function initGallery() {
    renderGallery();
    setupEventListeners();
}

// Render gallery based on current filters
function renderGallery() {
    gallery.innerHTML = '';
    
    // Filter images based on category and search
    filteredImages = galleryImages.filter(image => {
        const matchesCategory = currentCategory === 'all' || image.category === currentCategory;
        const matchesSearch = currentSearch === '' || 
            image.title.toLowerCase().includes(currentSearch) || 
            image.description.toLowerCase().includes(currentSearch) ||
            image.category.toLowerCase().includes(currentSearch);
        
        return matchesCategory && matchesSearch;
    });
    
    // Show/hide no results message
    if (filteredImages.length === 0) {
        noResultsElement.style.display = 'block';
    } else {
        noResultsElement.style.display = 'none';
    }
    
    // Update total images count
    totalImagesElement.textContent = filteredImages.length;
    
    // Determine how many images to show
    const imagesToShow = Math.min(displayedImages, filteredImages.length);
    
    // Create gallery items
    for (let i = 0; i < imagesToShow; i++) {
        const image = filteredImages[i];
        const galleryItem = createGalleryItem(image, i);
        gallery.appendChild(galleryItem);
    }
    
    // Update load more button visibility
    if (displayedImages >= filteredImages.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'inline-flex';
    }
    
    // Apply view mode
    gallery.className = currentView === 'list' ? 'gallery list-view' : 'gallery';
    
    // Apply effect class to all images
    document.querySelectorAll('.gallery-image').forEach(img => {
        img.className = `gallery-image ${currentEffect}`;
    });
}

// Create a gallery item element
function createGalleryItem(image, index) {
    const galleryItem = document.createElement('div');
    galleryItem.className = `gallery-item ${currentView === 'list' ? 'list-view' : ''}`;
    galleryItem.dataset.index = index;
    
    galleryItem.innerHTML = `
        <img src="${image.src}" alt="${image.title}" class="gallery-image ${currentEffect}">
        <div class="gallery-info">
            <h4 class="gallery-title">${image.title}</h4>
            <span class="gallery-category">${image.category}</span>
            <p class="gallery-description">${image.description}</p>
            <div class="gallery-meta">
                <span><i class="fas fa-camera"></i> ${image.camera}</span>
                <span><i class="fas fa-calendar"></i> ${image.date}</span>
            </div>
        </div>
    `;
    
    // Add click event to open lightbox
    galleryItem.addEventListener('click', () => openLightbox(index));
    
    return galleryItem;
}

// Open lightbox with selected image
function openLightbox(index) {
    currentLightboxIndex = index;
    updateLightbox();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Update lightbox content
function updateLightbox() {
    if (filteredImages.length === 0) return;
    
    const image = filteredImages[currentLightboxIndex];
    
    // Show loading state
    const loader = document.querySelector('.lightbox-loader');
    loader.classList.add('active');
    
    // Preload image
    const img = new Image();
    img.src = image.src;
    
    img.onload = () => {
        // Update lightbox content
        lightboxImage.src = image.src;
        lightboxImage.alt = image.title;
        lightboxTitle.textContent = image.title;
        lightboxDescription.textContent = image.description;
        lightboxCamera.textContent = image.camera;
        lightboxDate.textContent = image.date;
        lightboxCategory.textContent = image.category;
        
        // Update counter
        currentIndexElement.textContent = currentLightboxIndex + 1;
        totalImagesElement.textContent = filteredImages.length;
        
        // Apply effect to lightbox image
        lightboxImage.className = `lightbox-image ${currentEffect}`;
        
        // Hide loader
        loader.classList.remove('active');
    };
    
    img.onerror = () => {
        // Hide loader even if image fails to load
        loader.classList.remove('active');
    };
}

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Navigate to next image in lightbox
function nextImage() {
    currentLightboxIndex = (currentLightboxIndex + 1) % filteredImages.length;
    updateLightbox();
}

// Navigate to previous image in lightbox
function prevImage() {
    currentLightboxIndex = (currentLightboxIndex - 1 + filteredImages.length) % filteredImages.length;
    updateLightbox();
}

// Load more images
function loadMoreImages() {
    displayedImages += 8;
    renderGallery();
}

// Set up event listeners
function setupEventListeners() {
    // Category filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Update category and reset displayed images
            currentCategory = button.dataset.category;
            displayedImages = 8;
            
            // Re-render gallery
            renderGallery();
        });
    });
    
    // Effect buttons
    effectButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            effectButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Update effect
            currentEffect = button.dataset.effect;
            
            // Re-render gallery
            renderGallery();
            
            // Update lightbox if open
            if (lightbox.classList.contains('active')) {
                updateLightbox();
            }
        });
    });
    
    // View mode buttons
    viewButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            viewButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Update view mode
            currentView = button.dataset.view;
            
            // Re-render gallery
            renderGallery();
        });
    });
    
    // Search input
    searchInput.addEventListener('input', () => {
        currentSearch = searchInput.value.toLowerCase();
        displayedImages = 8;
        renderGallery();
    });
    
    // Load more button
    loadMoreBtn.addEventListener('click', loadMoreImages);
    
    // Lightbox navigation
    lightboxClose.addEventListener('click', closeLightbox);
    prevImageBtn.addEventListener('click', prevImage);
    nextImageBtn.addEventListener('click', nextImage);
    
    // Close lightbox when clicking outside image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        // Only handle keyboard events when lightbox is open
        if (!lightbox.classList.contains('active')) return;
        
        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                prevImage();
                break;
            case 'ArrowRight':
                nextImage();
                break;
        }
    });
    
    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
    
    // Footer category links
    document.querySelectorAll('.footer-section a[data-category]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Find and click the corresponding filter button
            const category = link.dataset.category;
            const correspondingButton = document.querySelector(`.filter-btn[data-category="${category}"]`);
            
            if (correspondingButton) {
                correspondingButton.click();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });
    
    // Subscribe form
    const subscribeForm = document.querySelector('.subscribe-form');
    const subscribeInput = subscribeForm.querySelector('input');
    const subscribeButton = subscribeForm.querySelector('button');
    
    subscribeButton.addEventListener('click', (e) => {
        e.preventDefault();
        
        if (subscribeInput.value && subscribeInput.value.includes('@')) {
            subscribeInput.value = '';
            alert('Thank you for subscribing to our newsletter!');
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// Initialize the gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', initGallery);