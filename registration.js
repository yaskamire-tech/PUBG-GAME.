document.getElementById('myForm').addEventListener('submit', function(event) {
    event.preventDefault();
  
    var isValid = true;
  
    // Name validation
    const name = document.getElementById('name').value;
    const nameError = document.getElementById('nameError');
    if (!name) {
      nameError.textContent = 'kindly input your name ';
      isValid = false;
    } else if( !/^[a-zA-Z\s]+$/.test(name)){
      nameError.textContent = 'Please use only letters';
      isValid = false;
    }else {
      nameError.textContent = '';
    }
  
    // Phone validation
    const phone = document.getElementById('phone').value;
    const phoneError = document.getElementById('phoneError');
    if (!phone) {
      phoneError.textContent = 'Please enter your phone number';
      isValid = false;
    } else if( !/^\d+$/.test(phone)) {
      phoneError.textContent = 'Please enter numbers only';
      isValid = false;
    } else {
      phoneError.textContent = '';
    }
  
    // Date validation
    const date = document.getElementById('date').value;
    const dateError = document.getElementById('dateError');
    const dateValue = new Date(date);
    const minDate = new Date('1900-01-01');
    const maxDate = new Date('2100-12-31');
    if (!date) {
      dateError.textContent = 'Please enter a date';
      isValid = false;
    } else if(dateValue < minDate || dateValue > maxDate){
      dateError.textContent = 'Please enter a valid date (between 1900 and 2100)';
      isValid = false;
    } else {
      dateError.textContent = '';
    }
  
    // Dropdown validation
    const select = document.getElementById('select').value;
    const selectError = document.getElementById('selectError');
    if (!select) {
      selectError.textContent = 'Please select your country';
      isValid = false;
    } else {
      selectError.textContent = '';
    }
  
    if (isValid) {
        // Form is valid, you can submit it
        alert('Form submitted successfully Thanks!!');
        this.submit();
    }
});