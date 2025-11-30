document.getElementById('myForm').addEventListener('submit', function(event) {
    event.preventDefault();

    var isValid = true;

    // Email validation
    const email = document.getElementById('email').value;
    const emailError = document.getElementById('emailError');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email) || email.length === 0) {
        emailError.innerText = 'Email is not valid';
        isValid = false;
    } else {
        emailError.innerText = '';
    }

    // Password validation
    const password = document.getElementById('password').value;
    const passwordError = document.getElementById('passwordError');
    
    if (password.length === 0) {
        passwordError.innerText = 'Password cannot be empty';
        isValid = false;
    } else {
        let passwordMessages = [];
        if (password.length <= 8 ){
            passwordMessages.push('Password must be longer than 8 characters');
        }
        if (password.length >= 18) {
            passwordMessages.push('Password must be less than 18 characters');
        }
        if (password === 'password') {
            passwordMessages.push('Password cannot be "password" please enter another password');
        }
        if (passwordMessages.length > 0) {
            passwordError.innerText = passwordMessages.join(', ');
            isValid = false;
        } else {
            passwordError.innerText = '';
        }
    }

    if (isValid) {
        // Form is valid, you can submit it
        alert('Form submitted successfully Thanks!!');
        this.submit();
    }
});
