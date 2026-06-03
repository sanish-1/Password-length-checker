document.addEventListener('DOMContentLoaded', () => {
    // Cache DOM elements
    const passwordInput = document.getElementById('password-input');
    const toggleVisibilityBtn = document.getElementById('toggle-visibility');
    const eyeOpenIcon = toggleVisibilityBtn.querySelector('.eye-open');
    const eyeClosedIcon = toggleVisibilityBtn.querySelector('.eye-closed');
    
    const progressFill = document.getElementById('progress-fill');
    const ruleLength = document.getElementById('rule-length');
    const charCount = document.getElementById('char-count');
// Note for young coders:
// All JavaScript code has been moved inside the "index.html" file
// under the <script> section to keep everything in one place!
    const MIN_LENGTH = 8;
    // Toggle visibility handler
    toggleVisibilityBtn.addEventListener('click', () => {
        const isPassword = passwordInput.getAttribute('type') === 'password';
        passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
        
        // Toggle icon states
        eyeOpenIcon.classList.toggle('hidden', !isPassword);
        eyeClosedIcon.classList.toggle('hidden', isPassword);
        
        passwordInput.focus();
    });
    // Real-time input validation listener
    passwordInput.addEventListener('input', () => {
        const value = passwordInput.value;
        const length = value.length;
        
        // Calculate progress percentage up to 100%
        const percentage = Math.min((length / MIN_LENGTH) * 100, 100);
        
        // Update progress bar UI
        progressFill.style.width = `${percentage}%`;
        
        // Update character counter text
        charCount.textContent = `${length} / ${MIN_LENGTH} char${length !== 1 ? 's' : ''}`;
        // Validate length condition
        if (length >= MIN_LENGTH) {
            progressFill.style.backgroundColor = 'var(--status-valid)';
            ruleLength.classList.add('valid');
            charCount.classList.add('valid');
        } else {
            progressFill.style.backgroundColor = 'var(--status-invalid)';
            ruleLength.classList.remove('valid');
            charCount.classList.remove('valid');
        }
    });
});

