// For availability filters like "In stock" with i tag change
function updateAvailabilitySelection() {
    const inStock = document.getElementById("in-stock").checked;
    const selectedCount = document.getElementById("selected-count");
    const icon = document.getElementById('check-before-click'); // Target the <i> tag
    
    // Add or remove the availability filter pill and toggle the <i> tag
    if (inStock) {
      updateSelection('In stock');
      selectedCount.innerHTML = "1 selected";
      
      // Change the icon to checked
      icon.classList.remove('ri-checkbox-blank-line');
      icon.classList.add('ri-checkbox-fill');
    } else {
      selectedCount.innerHTML = "0 selected";
      removeFilter('In stock');
      
      // Revert the icon to unchecked
      icon.classList.remove('ri-checkbox-fill');
      icon.classList.add('ri-checkbox-blank-line');
    }
  }
  
  // Manage selected filters dynamically
  function updateSelection(filterName) {
    const selectedFiltersArea = document.getElementById('selected-filters-area');
    
    // Check if the filter is already selected
    const existingFilter = document.getElementById(filter-${filterName});
  
    if (!existingFilter) {
      // Add the selected filter
      const filterPill = document.createElement('div');
      filterPill.classList.add('selected-filter-pill');
      filterPill.id = filter-${filterName};
      filterPill.innerHTML = `
        <span>${filterName}</span>
        <span class="remove-filter" onclick="removeFilter('${filterName}')">&times;</span>
      `;
      selectedFiltersArea.appendChild(filterPill);
    }
  
    // Update the count of selected filters
    updateSelectedCount();
  }
  
  // For price range filters
  function updatePriceSelection() {
    const priceFrom = document.getElementById('price-from').value;
    const priceTo = document.getElementById('price-to').value;
    const selectedFiltersArea = document.getElementById('selected-filters-area');
    
    if (priceFrom && priceTo) {
      // Check if price range is already selected
      let priceFilter = document.getElementById('filter-price');
      
      if (!priceFilter) {
        // Add price range filter
        priceFilter = document.createElement('div');
        priceFilter.classList.add('selected-filter-pill');
        priceFilter.id = 'filter-price';
        priceFilter.innerHTML = `
          <span>€${priceFrom} - €${priceTo}</span>
          <span class="remove-filter" onclick="removeFilter('price')">&times;</span>
        `;
        selectedFiltersArea.appendChild(priceFilter);
      } else {
        // Update the price range
        priceFilter.querySelector('span').innerText = €${priceFrom} - €${priceTo};
      }
  
      // Update the count of selected filters
      updateSelectedCount();
    }
  }
  
  // Remove filter pills
  function removeFilter(filterName) {
    const filterElement = document.getElementById(filter-${filterName});
    if (filterElement) {
      filterElement.remove();
    }
    
    // Update the count of selected filters
    updateSelectedCount();
  }
  
  // Reset price filter and remove its pill
  function resetPriceFilter() {
    document.getElementById('price-from').value = '';
    document.getElementById('price-to').value = '';
    removeFilter('price');
    updateSelectedCount();
  }
  
  // Update the count of selected filters
  function updateSelectedCount() {
    const selectedCount = document.getElementById('selected-filters-area').children.length;
    document.getElementById('selected-count').innerText = ${selectedCount} selected;
  }
  
  
  // Show Thank You message after form submission
  function showThankYouMessage(event) {
    event.preventDefault();  // Prevent form from submitting
  
    const emailInput = document.getElementById('email');
  
    // Check if email is valid before proceeding
    if (emailInput.checkValidity()) {
        // Show the Thank You message
        document.getElementById('thank-you-message').style.display = 'block';
    }
  }
  function validateEmail() {
    const emailInput = document.getElementById('email');
    const submitButton = document.getElementById('submit-button');
  
    // Check if the email input is valid
    if (emailInput.checkValidity()) {
        submitButton.disabled = false;  // Enable the button
    } else {
        submitButton.disabled = true;   // Disable the button
    }
  }
  function openPageHome(){
    window.location.href = 'shp.html';
  }
  function openproductpage(){
    window.location.href = 'productpage.html';
  }
  function openPageSkincare() {
      window.location.href = 'skincare.html'; // Redirects to the new page
  }
  function openPageAbout(){
    window.location.href='about.html';
  }
  function openPageProfileInfo(){
    window.location.href='profileinfo.html';
  }
  function openPageAppareal(){
    window.location.href='apparel.html';
  }
  function openPageAccer(){
    window.location.href='accer.html';
  }
  function openPageProducts(){
    window.location.href='products.html';
  }
  
  function openPageBestseller(){
    window.location.href='bestseller.html';
  }
  function openPagefaq(){
    window.location.href='faq.html';
  }
  function openPagetips(){
    window.location.href='tips.html';
  }
  function openPageBlog(){
    window.location.href='blog.html';
  }
  function openPageContacts(){
    window.location.href='contact.html';
  }
  function openCheckOutPage(){
    window.location.href='checkoutpage.html';
  }
  function openGoogleMaps() {
    window.open("https://www.google.com/maps", "_blank");
  }
  function booknow() {
    window.open("https://www.calendly.com", "_blank");
  }
  
  
  document.addEventListener('DOMContentLoaded', function () {
    const emailField = document.getElementById('unique-email-field');
    const passwordField = document.getElementById('unique-password-field');
    const signInButton = document.querySelector('.unique-sign-in-btn');
  
    // Disable the button initially
    signInButton.disabled = true;
  
    // Function to check if both fields are filled
    function checkFields() {
        if (emailField.value.trim() !== '' && passwordField.value.trim() !== '') {
            signInButton.disabled = false; // Enable button
        } else {
            signInButton.disabled = true; // Disable button
        }
    }
  
    // Add event listeners to check the fields on input
    emailField.addEventListener('input', checkFields);
    passwordField.addEventListener('input', checkFields);
  
    // Handle the sign-in button click
    signInButton.addEventListener('click', function (event) {
        event.preventDefault(); // Prevent form submission
  
        // Example validation (can add more detailed checks here)
        if (emailField.value.includes('@') && passwordField.value.length >= 6) {
            // If validation passes, redirect to account page
            window.location.href = 'user-account.html'; // Ensure this path is correct
        } else {
            alert('Please enter a valid email and a password with at least 6 characters.');
        }
    });
  });
  
  
  function toggleAddressSection() {
    const accountSection = document.getElementById('accountDetails');
    const addressSection = document.getElementById('addressSection');
  
    // Toggle visibility
    if (accountSection.style.display === 'none') {
        accountSection.style.display = 'block'; // Show account section
        addressSection.style.display = 'none'; // Hide address section
    } else {
        accountSection.style.display = 'none'; // Hide account section
        addressSection.style.display = 'block'; // Show address section
    }
  }
  
  function addToCart(name, price, image) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = { name, price, image, quantity: 1 };
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(name + " has been added to your cart!");
  }