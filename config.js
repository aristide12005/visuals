// Configuration file for Aristide Visuals Website
// Update these settings to customize your project

const PROJECT_CONFIG = {
    // Project Information
    projectName: "Aristide Visuals - Client Project",
    projectDescription: "Professional visual content ready for download",
    
    // Contact Information (update in index.html as well)
    phone: "+221 788742619",
    email: "aristideonline481@gmail.com",
    whatsapp: "https://wa.me/221788742619",
    
    // Image Configuration
    assetsFolder: "assets",
    
    // Add your image filenames here
    // Put your images in the 'assets' folder and list them below
    images: [
        // Example entries - replace with your actual image filenames
        // 'wedding-photo-1.jpg',
        // 'wedding-photo-2.jpg',
        // 'portrait-session-1.jpg',
        // 'event-coverage-1.jpg',
        // 'product-photography-1.jpg'
    ],
    
    // Display Options
    galleryColumns: {
        desktop: 4,
        tablet: 3,
        mobile: 2
    },
    
    // Download Options
    downloadSettings: {
        includeTimestamp: true,
        filenamePrefix: "aristide_visuals"
    }
};

// Export for use in main script
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PROJECT_CONFIG;
}