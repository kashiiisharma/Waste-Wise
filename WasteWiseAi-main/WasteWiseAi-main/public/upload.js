// Image upload handler

// State for tracking upload status
let currentFile = null;
let isUploading = false;

/**
 * Initialize the upload functionality
 * @param {Object} elements - DOM elements for upload functionality
 */
export function initializeUpload(elements) {
  const { 
    uploadArea, 
    fileInput, 
    previewImage, 
    uploadIconDefault, 
    loadingElement, 
    resultsSection, 
    uploadSection, 
    newUploadButton 
  } = elements;
  
  // Set up event listeners
  uploadArea.addEventListener('dragover', handleDragOver);
  uploadArea.addEventListener('dragleave', handleDragLeave);
  uploadArea.addEventListener('drop', (e) => handleDrop(e, elements));
  fileInput.addEventListener('change', (e) => handleFileSelect(e, elements));
  
  // Reset button
  if (newUploadButton) {
    newUploadButton.addEventListener('click', () => resetUpload(elements));
  }
}

/**
 * Handle drag over event
 * @param {Event} e - Drag event
 */
function handleDragOver(e) {
  e.preventDefault();
  e.stopPropagation();
  
  if (isUploading) return;
  
  this.classList.add('active');
}

/**
 * Handle drag leave event
 * @param {Event} e - Drag event
 */
function handleDragLeave(e) {
  e.preventDefault();
  e.stopPropagation();
  
  this.classList.remove('active');
}

/**
 * Handle drop event
 * @param {Event} e - Drop event
 * @param {Object} elements - DOM elements
 */
function handleDrop(e, elements) {
  e.preventDefault();
  e.stopPropagation();
  
  const { uploadArea } = elements;
  uploadArea.classList.remove('active');
  
  if (isUploading) return;
  
  const dt = e.dataTransfer;
  const files = dt.files;
  
  if (files.length) {
    processFile(files[0], elements);
  }
}

/**
 * Handle file selection from input
 * @param {Event} e - Change event
 * @param {Object} elements - DOM elements
 */
function handleFileSelect(e, elements) {
  if (isUploading) return;
  
  const files = e.target.files;
  
  if (files.length) {
    processFile(files[0], elements);
  }
}

/**
 * Process the selected file
 * @param {File} file - The selected file
 * @param {Object} elements - DOM elements
 */
function processFile(file, elements) {
  // Check if file is an image
  if (!file.type.match('image.*')) {
    alert('Please select an image file');
    return;
  }
  
  const { previewImage, uploadIconDefault, loadingElement, uploadSection, resultsSection } = elements;
  
  currentFile = file;
  isUploading = true;
  
  // Show preview
  const reader = new FileReader();
  
  reader.onload = (e) => {
    previewImage.src = e.target.result;
    previewImage.classList.remove('hidden');
    uploadIconDefault.classList.add('hidden');
    
    // Show loading after a short delay to allow preview to be seen
    setTimeout(() => {
      loadingElement.classList.remove('hidden');
      
      // Simulate analysis time (2-3 seconds)
      setTimeout(() => {
        isUploading = false;
        loadingElement.classList.add('hidden');
        uploadSection.classList.add('hidden');
        resultsSection.classList.remove('hidden');
        
        // Trigger the analysis result event
        const analysisCompleteEvent = new CustomEvent('analysisComplete', {
          detail: { file: currentFile }
        });
        document.dispatchEvent(analysisCompleteEvent);
      }, 2000 + Math.random() * 1000);
    }, 500);
  };
  
  reader.readAsDataURL(file);
}

/**
 * Reset the upload form to initial state
 * @param {Object} elements - DOM elements
 */
export function resetUpload(elements) {
  const { 
    previewImage, 
    uploadIconDefault, 
    loadingElement, 
    resultsSection, 
    uploadSection,
    fileInput
  } = elements;
  
  // Reset state
  currentFile = null;
  isUploading = false;
  
  // Reset UI
  previewImage.classList.add('hidden');
  uploadIconDefault.classList.remove('hidden');
  loadingElement.classList.add('hidden');
  resultsSection.classList.add('hidden');
  uploadSection.classList.remove('hidden');
  
  // Clear file input
  fileInput.value = '';
}