import './style.css';
import { initializeUpload, resetUpload } from './upload.js';
// import { initializeUpload } from './upload.js';

initializeUpload(elements); // use it

import { analyzeWasteImage, displayAnalysisResults } from './suggestionEngine.js';
import { initializeWasteGuide, setupNavigation } from './ui.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize navigation and UI elements
  setupNavigation();
  initializeWasteGuide();

  // Set up upload functionality
  const uploadElements = {
    uploadArea: document.getElementById('upload-area'),
    fileInput: document.getElementById('file-input'),
    previewImage: document.getElementById('preview-image'),
    uploadIconDefault: document.getElementById('upload-icon-default'),
    loadingElement: document.getElementById('loading'),
    resultsSection: document.getElementById('results-section'),
    uploadSection: document.getElementById('upload-section'),
    newUploadButton: document.getElementById('new-upload'),
    resultsContainer: document.querySelector('.results-container')
  };

  initializeUpload(uploadElements);

  // Set up result elements
  const resultElements = {
    wasteTypeElement: document.getElementById('waste-type'),
    wasteCategoryElement: document.getElementById('waste-category'),
    disposalMethodsList: document.getElementById('disposal-methods-list'),
    environmentalImpactText: document.getElementById('environmental-impact-text'),
    impactLevel: document.getElementById('impact-level'),
    impactDescription: document.getElementById('impact-description'),
    alternativesList: document.getElementById('alternatives-list'),
    resultsContainer: document.querySelector('.results-container')
  };

  // Listen for analysis complete event
  document.addEventListener('analysisComplete', async (e) => {
    const file = e.detail.file;

    try {
      // Analyze the waste image
      const wasteItem = await analyzeWasteImage(file);

      // Display results
      displayAnalysisResults(wasteItem, resultElements);
    } catch (error) {
      console.error('Error analyzing waste:', error);

      // Show error message
      resultElements.wasteTypeElement.textContent = 'Analysis Error';
      resultElements.wasteCategoryElement.textContent = 'Unknown';
      resultElements.environmentalImpactText.textContent =
        'Sorry, we could not analyze this image. Please try again with a clearer image of a waste item.';
    }
  });
});
// import { initializeUpload } from './uploadHandler.js'; // Make sure the path is correct

document.addEventListener('DOMContentLoaded', () => {
  initializeUpload({
    uploadArea: document.getElementById('upload-area'),
    fileInput: document.getElementById('file-input'),
    previewImage: document.getElementById('preview-image'),
    uploadIconDefault: document.getElementById('upload-icon-default'),
    loadingElement: document.getElementById('loading'),
    resultsSection: document.getElementById('results-section'),
    uploadSection: document.getElementById('upload-section'),
    newUploadButton: document.getElementById('new-upload'),
  });
});
