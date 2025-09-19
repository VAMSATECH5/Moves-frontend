// i18next configuration and initialization
let currentLanguage = localStorage.getItem('language') || 'en';

// Initialize i18next
i18next.init({
    lng: currentLanguage,
    fallbackLng: 'en',
    debug: true,
    resources: {}
}, function(err, t) {
    if (err) {
        console.error('i18next initialization failed:', err);
        return;
    }
    
    // Load translations and update page
    loadTranslations().then(() => {
        updatePageContent();
        updateLanguageSelector();
    });
});

// Load translations from languages.json
async function loadTranslations() {
    try {
        const response = await fetch('./languages.json');
        const translations = await response.json();
        
        // Add resources to i18next
        Object.keys(translations).forEach(lang => {
            i18next.addResourceBundle(lang, 'translation', translations[lang], true, true);
        });
    } catch (error) {
        console.error('Failed to load translations:', error);
    }
}

// Change language function
function changeLanguage(lang) {
    // Add transition class
    document.body.classList.add('language-changing');
    
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    i18next.changeLanguage(lang, () => {
        // Update content immediately
        updatePageContent();
        updateLanguageSelector();
        
        // Update HTML lang attribute
        document.documentElement.lang = lang;
        
        // Small delay for smooth transition, then update again to ensure all elements are caught
        setTimeout(() => {
            updatePageContent();
            
            // Remove transition class
            document.body.classList.remove('language-changing');
        }, 50);
    });
}

// Update page content with translations
function updatePageContent() {
    // console.log('Updating page content for language:', currentLanguage);
    
    // Update all elements with data-i18n attributes
    const elementsToTranslate = document.querySelectorAll('[data-i18n]');
    // console.log('Found', elementsToTranslate.length, 'elements to translate');
    
    elementsToTranslate.forEach((element, index) => {
        const key = element.getAttribute('data-i18n');
        const translation = i18next.t(key);
        
        // console.log(`Element ${index}: key=${key}, translation=${translation}`);
        
        // Always update if we have a translation
        if (translation) {
            // Handle HTML content for address fields
            if (key === 'footer.address' || key === 'contact.info.addressText') {
                element.innerHTML = translation;
            } else {
                // Handle both textContent and innerHTML cases
                if (element.children.length === 0) {
                    element.textContent = translation;
                } else {
                    // If element has children, try to update the text node
                    const textNodes = Array.from(element.childNodes).filter(node => node.nodeType === Node.TEXT_NODE);
                    if (textNodes.length > 0) {
                        textNodes[0].textContent = translation;
                    } else {
                        element.textContent = translation;
                    }
                }
            }
        }
    });
    
    // Update hero carousel if it exists
    updateHeroCarousel();
    
    // Force a repaint to ensure changes are visible
    document.body.offsetHeight;
}

// Helper function to update element text
function updateElement(selector, key) {
    const elements = document.querySelectorAll(selector);
    elements.forEach(element => {
        const translation = i18next.t(key);
        if (translation && translation !== key) {
            element.textContent = translation;
        }
    });
}

// Update hero carousel content
function updateHeroCarousel() {
    const slides = i18next.t('hero.slides', { returnObjects: true });
    if (slides && Array.isArray(slides)) {
        const carouselSlides = document.querySelectorAll('.carousel-slide');
        carouselSlides.forEach((slide, index) => {
            if (slides[index]) {
                const title = slide.querySelector('h2');
                const description = slide.querySelector('p');
                if (title) title.textContent = slides[index].title;
                if (description) description.textContent = slides[index].description;
            }
        });
    }
}

// Update language selector
function updateLanguageSelector() {
    const floatingSelector = document.getElementById('floating-language-selector');
    
    if (floatingSelector) {
        floatingSelector.textContent = currentLanguage === 'hi' ? '🌐 हि' : '🌐 EN';
    }
}

// Initialize language selector event listeners
function initLanguageSelectors() {
    const floatingSelector = document.getElementById('floating-language-selector');
    
    if (floatingSelector) {
        floatingSelector.addEventListener('click', () => {
            const newLang = currentLanguage === 'en' ? 'hi' : 'en';
            changeLanguage(newLang);
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initLanguageSelectors();
});

// Export functions for global use
window.changeLanguage = changeLanguage;
window.updatePageContent = updatePageContent;
window.initLanguageSelectors = initLanguageSelectors;