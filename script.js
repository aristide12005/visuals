// Image data - Images from imgs folder
const imageData = [
    'event_sample_3.jpg',
    'event_sample_4.jpg',
    'event_sample_7.jpg',
    'fashion_sample_4.jpg',
    'fashion_sample_5.webp',
    'fashion_sample_9.jpg',
    'landscape_sample_5.jpg',
    'landscape_sample_7.jpg',
    'landscape_sample_8.jpg',
    'portrait_sample_2.jpg',
    'portrait_sample_5.jpg',
    'portrait_sample_8.jpg',
    'product_sample_4.jpg',
    'product_sample_6.webp',
    'product_sample_7.jpg',
    'wedding_sample_2.jpg',
    'wedding_sample_3.jpg',
    'wedding_sample_9.jpg'
];

// Configuration
const CONFIG = {
    ASSETS_FOLDER: 'imgs',
    PROJECT_NAME: 'Sample Portfolio - Aristide Visuals',
    PROJECT_DESCRIPTION: 'Professional photography samples ready for download'
};

// State management
let currentImageIndex = 0;
let images = [];
let isLoading = false;

// DOM elements
const elements = {
    galleryGrid: null,
    loadingSpinner: null,
    modal: null,
    modalImage: null,
    modalClose: null,
    modalPrev: null,
    modalNext: null,
    modalOverlay: null,
    downloadBtn: null,
    downloadProgress: null,
    progressFill: null,
    projectTitle: null,
    projectDescription: null
};

// Initialize the application
document.addEventListener('DOMContentLoaded', async function () {
    initializeElements();
    setupEventListeners();
    await loadImages();
    renderGallery();
    updateProjectInfo();
});

// Initialize DOM element references
function initializeElements() {
    elements.galleryGrid = document.getElementById('galleryGrid');
    elements.loadingSpinner = document.getElementById('loadingSpinner');
    elements.modal = document.getElementById('imageModal');
    elements.modalImage = document.getElementById('modalImage');
    elements.modalClose = document.getElementById('modalClose');
    elements.modalPrev = document.getElementById('modalPrev');
    elements.modalNext = document.getElementById('modalNext');
    elements.modalOverlay = document.getElementById('modalOverlay');
    elements.downloadBtn = document.getElementById('downloadAllBtn');
    elements.downloadProgress = document.getElementById('downloadProgress');
    elements.progressFill = document.getElementById('progressFill');
    elements.projectTitle = document.getElementById('projectTitle');
    elements.projectDescription = document.getElementById('projectDescription');
}

// Set up event listeners
function setupEventListeners() {
    // Modal controls
    elements.modalClose.addEventListener('click', closeModal);
    elements.modalOverlay.addEventListener('click', closeModal);
    elements.modalPrev.addEventListener('click', showPreviousImage);
    elements.modalNext.addEventListener('click', showNextImage);

    // Download functionality
    elements.downloadBtn.addEventListener('click', downloadAllImages);

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);

    // Touch gestures for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    elements.modalImage.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    elements.modalImage.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                showNextImage();
            } else {
                showPreviousImage();
            }
        }
    }
}

// Handle keyboard navigation
function handleKeyboardNavigation(e) {
    if (!elements.modal.classList.contains('active')) return;

    switch (e.key) {
        case 'Escape':
            closeModal();
            break;
        case 'ArrowLeft':
            showPreviousImage();
            break;
        case 'ArrowRight':
            showNextImage();
            break;
    }
}

// Load images from assets folder
async function loadImages() {
    try {
        elements.loadingSpinner.style.display = 'block';

        // If no images specified in imageData array, try to auto-discover
        if (imageData.length === 0) {
            images = await discoverImages();
        } else {
            images = imageData.map((filename, index) => ({
                src: `${CONFIG.ASSETS_FOLDER}/${filename}`,
                alt: `Project Image ${index + 1}`,
                filename: filename
            }));
        }

        // Filter out any broken images
        const validImages = [];
        for (let img of images) {
            if (await isImageValid(img.src)) {
                validImages.push(img);
            }
        }

        images = validImages;
        elements.loadingSpinner.style.display = 'none';

        if (images.length === 0) {
            showNoImagesMessage();
        }

    } catch (error) {
        console.error('Error loading images:', error);
        elements.loadingSpinner.style.display = 'none';
        showErrorMessage('Failed to load images. Please check the assets folder.');
    }
}

// Auto-discover images in assets folder
async function discoverImages() {
    const discoveredImages = [];
    const commonExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'];

    // Note: This is a fallback method since we can't actually list directory contents
    // In a real implementation, you would need a server-side solution or pre-defined image list
    // For now, we'll create placeholder entries that the user can modify

    return discoveredImages;
}

// Check if an image is valid/loadable
function isImageValid(src) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = src;
    });
}

// Render the gallery
function renderGallery() {
    if (images.length === 0) return;

    elements.galleryGrid.innerHTML = '';

    images.forEach((image, index) => {
        const imageCard = createImageCard(image, index);
        elements.galleryGrid.appendChild(imageCard);
    });

    // Add fade-in animation
    elements.galleryGrid.classList.add('fade-in');
}

// Create an image card element
function createImageCard(image, index) {
    const card = document.createElement('div');
    card.className = 'image-card';
    card.addEventListener('click', () => openModal(index));

    const img = document.createElement('img');
    img.src = image.src;
    img.alt = image.alt;
    img.loading = 'lazy';

    card.appendChild(img);
    return card;
}

// Update project information
function updateProjectInfo() {
    elements.projectTitle.textContent = CONFIG.PROJECT_NAME;
    elements.projectDescription.textContent = CONFIG.PROJECT_DESCRIPTION;
}

// Open modal with specific image
function openModal(index) {
    currentImageIndex = index;
    elements.modalImage.src = images[index].src;
    elements.modalImage.alt = images[index].alt;
    elements.modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Update navigation button states
    updateNavigationButtons();
}

// Close modal
function closeModal() {
    elements.modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Show previous image
function showPreviousImage() {
    if (currentImageIndex > 0) {
        currentImageIndex--;
        elements.modalImage.src = images[currentImageIndex].src;
        elements.modalImage.alt = images[currentImageIndex].alt;
        updateNavigationButtons();
    }
}

// Show next image
function showNextImage() {
    if (currentImageIndex < images.length - 1) {
        currentImageIndex++;
        elements.modalImage.src = images[currentImageIndex].src;
        elements.modalImage.alt = images[currentImageIndex].alt;
        updateNavigationButtons();
    }
}

// Update navigation button states
function updateNavigationButtons() {
    elements.modalPrev.style.opacity = currentImageIndex === 0 ? '0.5' : '1';
    elements.modalNext.style.opacity = currentImageIndex === images.length - 1 ? '0.5' : '1';
}

// Helper function to fetch image blob (handles local files better)
async function getImageBlob(url) {
    // 1. Try Fetch first
    try {
        const response = await fetch(url);
        if (!response.ok) {
            // For local files, status might be 0 or 200, but fetch usually throws if blocked
            if (window.location.protocol === 'file:' && response.status === 0) {
                // This might be okay for some browsers
            } else {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
        }
        const blob = await response.blob();
        if (blob.size > 0) return blob;
        throw new Error('Fetched blob is empty');
    } catch (e) {
        console.warn(`Fetch failed for ${url}, trying XHR fallback`, e);
    }

    // 2. Try XHR (better for local files in some browsers)
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', url, true);
        xhr.responseType = 'blob';

        xhr.onload = () => {
            if (xhr.status === 200 || xhr.status === 0) { // status 0 for local files
                const blob = xhr.response;
                if (blob && blob.size > 0) {
                    resolve(blob);
                } else {
                    reject(new Error('XHR response is empty'));
                }
            } else {
                reject(new Error(`XHR failed with status ${xhr.status}`));
            }
        };

        xhr.onerror = () => reject(new Error('XHR network error'));
        xhr.ontimeout = () => reject(new Error('XHR timeout'));

        xhr.send();
    });
}

// Download all images as ZIP
async function downloadAllImages() {
    if (isLoading || images.length === 0) return;

    try {
        isLoading = true;
        elements.downloadBtn.disabled = true;
        elements.downloadProgress.classList.add('active');
        elements.progressFill.style.width = '0%';

        // Create ZIP file
        const zip = new JSZip();
        let processedCount = 0;
        let successCount = 0;
        let errors = [];

        // Add each image to the ZIP
        for (const image of images) {
            try {
                const blob = await getImageBlob(image.src);
                const filename = image.filename || `image_${processedCount + 1}.jpg`;
                zip.file(filename, blob);
                successCount++;
            } catch (error) {
                console.error(`Failed to download ${image.src}:`, error);
                errors.push(`${image.filename}: ${error.message}`);
            }

            processedCount++;
            const progress = (processedCount / images.length) * 80; // 80% for loading
            elements.progressFill.style.width = `${progress}%`;
        }

        if (successCount === 0) {
            throw new Error('Could not download any images. If you are opening this file directly (file://), browser security might be blocking access. Please try using a local server (e.g., VS Code Live Server).');
        }

        // Generate and download ZIP
        elements.progressFill.style.width = '90%';
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        elements.progressFill.style.width = '100%';

        // Create download filename with timestamp
        const timestamp = new Date().toISOString().split('T')[0];
        const zipFilename = `aristide_visuals_${timestamp}.zip`;

        // Download the file
        saveAs(zipBlob, zipFilename);

        // Hide progress after a short delay
        setTimeout(() => {
            elements.downloadProgress.classList.remove('active');
            elements.progressFill.style.width = '0%';

            if (successCount < images.length) {
                alert(`Downloaded ${successCount} of ${images.length} images. Some images failed to load.`);
            }
        }, 1000);

    } catch (error) {
        console.error('Error creating ZIP file:', error);
        showErrorMessage(`Failed to create download: ${error.message}`);
        alert(error.message); // Explicitly alert the user
        elements.downloadProgress.classList.remove('active');
        elements.progressFill.style.width = '0%';
    } finally {
        isLoading = false;
        elements.downloadBtn.disabled = false;
    }
}

// Show no images message
function showNoImagesMessage() {
    elements.galleryGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 64px 0; color: #4B5563;">
            <h3 style="margin-bottom: 16px; color: #111827;">No images found</h3>
            <p>Please add your project images to the <strong>assets</strong> folder and update the imageData array in script.js</p>
        </div>
    `;
}

// Show error message
function showErrorMessage(message) {
    elements.galleryGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 64px 0; color: #EF4444;">
            <h3 style="margin-bottom: 16px;">Error</h3>
            <p>${message}</p>
        </div>
    `;
}

// Utility function to add new images (for easy updating)
function addImage(filename, alt = '') {
    if (!filename) return;

    imageData.push(filename);
    const newImage = {
        src: `${CONFIG.ASSETS_FOLDER}/${filename}`,
        alt: alt || `Project Image ${imageData.length}`,
        filename: filename
    };

    images.push(newImage);
    renderGallery();
}

// Utility function to remove image
function removeImage(index) {
    if (index >= 0 && index < imageData.length) {
        imageData.splice(index, 1);
        images.splice(index, 1);
        renderGallery();
    }
}

// Export utility functions for easy modification
window.aristideVisuals = {
    addImage,
    removeImage,
    setProjectInfo: (name, description) => {
        CONFIG.PROJECT_NAME = name;
        CONFIG.PROJECT_DESCRIPTION = description;
        updateProjectInfo();
    },
    getImages: () => images,
    getImageCount: () => images.length
};