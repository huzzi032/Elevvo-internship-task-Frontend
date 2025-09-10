
        document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('contactForm');
            const successMessage = document.getElementById('successMessage');
            
            // Get all error elements
            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            const subjectError = document.getElementById('subjectError');
            const messageError = document.getElementById('messageError');
            
            // Get all input elements
            const fullName = document.getElementById('fullName');
            const email = document.getElementById('email');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');

            function validateEmail(email) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailRegex.test(email);
            }

            function showError(element, errorElement, message) {
                element.classList.add('error-border');
                errorElement.textContent = message;
                errorElement.classList.add('show');
            }

            function hideError(element, errorElement) {
                element.classList.remove('error-border');
                errorElement.classList.remove('show');
            }

            function validateField(field, errorElement, validationFn, errorMessage) {
                const value = field.value.trim();
                if (!value) {
                    showError(field, errorElement, errorMessage);
                    return false;
                }
                
                if (validationFn && !validationFn(value)) {
                    showError(field, errorElement, errorMessage);
                    return false;
                }
                
                hideError(field, errorElement);
                return true;
            }

            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                let isValid = true;
                
                // Validate full name
                if (!validateField(fullName, nameError, null, 'Please enter your full name')) {
                    isValid = false;
                }
                
                // Validate email
                if (!validateField(email, emailError, validateEmail, 'Please enter a valid email address')) {
                    isValid = false;
                }
                
                // Validate subject
                if (!validateField(subject, subjectError, null, 'Please enter a subject')) {
                    isValid = false;
                }
                
                // Validate message
                if (!validateField(message, messageError, null, 'Please enter your message')) {
                    isValid = false;
                }
                
                if (isValid) {
                    // Simulate form submission
                    successMessage.classList.add('show');
                    form.reset();
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        successMessage.classList.remove('show');
                    }, 5000);
                }
            });

            // Real-time validation on input change
            fullName.addEventListener('input', () => {
                validateField(fullName, nameError, null, 'Please enter your full name');
            });

            email.addEventListener('input', () => {
                validateField(email, emailError, validateEmail, 'Please enter a valid email address');
            });

            subject.addEventListener('input', () => {
                validateField(subject, subjectError, null, 'Please enter a subject');
            });

            message.addEventListener('input', () => {
                validateField(message, messageError, null, 'Please enter your message');
            });
        });
   