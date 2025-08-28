// UI-related functions

import { filterWasteItemsByCategory, wasteItems } from './wasteData.js';

/**
 * Initialize the waste guide section with items
 */
export function initializeWasteGuide() {
  const wasteItemsGrid = document.getElementById('waste-items-grid');
  const categoryButtons = document.querySelectorAll('.category-button');
  
  // Populate initial items
  renderWasteItems(wasteItems, wasteItemsGrid);
  
  // Set up category filter buttons
  categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Update active button
      categoryButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      // Filter items
      const category = button.dataset.category;
      const filteredItems = filterWasteItemsByCategory(category);
      
      // Re-render grid
      renderWasteItems(filteredItems, wasteItemsGrid);
    });
  });
}

/**
 * Render waste items to the grid
 * @param {Array} items - Array of waste items to render
 * @param {HTMLElement} container - Container element for the grid
 */
function renderWasteItems(items, container) {
  container.innerHTML = '';
  
  items.forEach(item => {
    const itemElement = createWasteItemElement(item);
    container.appendChild(itemElement);
  });
  
  // If no items, show a message
  if (items.length === 0) {
    const noItems = document.createElement('p');
    noItems.textContent = 'No waste items found for this category.';
    noItems.style.gridColumn = '1 / -1';
    noItems.style.textAlign = 'center';
    container.appendChild(noItems);
  }
}

/**
 * Create a waste item card element
 * @param {Object} item - Waste item data
 * @returns {HTMLElement} - The created element
 */
function createWasteItemElement(item) {
  const itemElement = document.createElement('div');
  itemElement.className = 'waste-item';
  
  const image = document.createElement('img');
  image.className = 'waste-item-image';
  image.src = item.image;
  image.alt = item.name;
  
  const content = document.createElement('div');
  content.className = 'waste-item-content';
  
  const category = document.createElement('span');
  category.className = 'waste-item-category';
  category.textContent = item.category.charAt(0).toUpperCase() + item.category.slice(1);
  
  const title = document.createElement('h3');
  title.textContent = item.name;
  
  const description = document.createElement('p');
  description.textContent = item.disposalMethods[0];
  
  content.appendChild(category);
  content.appendChild(title);
  content.appendChild(description);
  
  itemElement.appendChild(image);
  itemElement.appendChild(content);
  
  // Add click event to show the item details
  itemElement.addEventListener('click', () => {
    // In a full application, this would show a modal with details
    // For now, we'll just scroll to the upload section and suggest uploading an image
    document.getElementById('upload-section').scrollIntoView({ behavior: 'smooth' });
  });
  
  return itemElement;
}

/**
 * Set up page navigation and smooth scrolling
 */
export function setupNavigation() {
  // Scroll to upload button
  const scrollToUploadBtn = document.getElementById('scroll-to-upload');
  if (scrollToUploadBtn) {
    scrollToUploadBtn.addEventListener('click', () => {
      document.getElementById('upload-section').scrollIntoView({ behavior: 'smooth' });
    });
  }
  
  // Navigation links
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      // Only handle links with hash
      if (link.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
          
          // Update active link
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  });
  
  // Contact form submission
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // In a real app, this would send the form data to a server
      alert('Thank you for your message! We will get back to you soon.');
      contactForm.reset();
    });
  }
  
  // Newsletter form
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // In a real app, this would send the form data to a server
      alert('Thank you for subscribing to our newsletter!');
      newsletterForm.reset();
    });
  }
}