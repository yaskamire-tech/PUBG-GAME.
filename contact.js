document.getElementById('contactForm').addEventListener('submit', function(event) {
  event.preventDefault();

  var isValid = true;

  // Name validation
  const name = document.getElementById('name').value;
  const nameError = document.getElementById('nameError');

  if (!name) {
      nameError.textContent = 'kindly input your name';
      isValid = false;
  } else if (!/^[a-zA-Z\s]+$/.test(name)) {
      nameError.textContent = 'Please use only letters';
      isValid = false;
  } else {
      nameError.textContent = '';
  }

  // Email validation
  const email = document.getElementById('email').value.trim();
  const emailError = document.getElementById('emailError');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email) || email.length === 0) {
      emailError.innerText = 'Email is not valid';
      isValid = false;
  } else {
      emailError.innerText = '';
  }



  // Message validation
  const message = document.getElementById('message').value;
  const messageError = document.getElementById('messageError');
  if (!message) {
      messageError.innerText = 'Please write your  message';
      isValid = false;
  } else {
      messageError.innerText = '';
  }

  if (isValid) {
      // Form is valid, you can submit it
      alert('Form submitted successfully Thanks!!');
      this.submit();
  }
});
