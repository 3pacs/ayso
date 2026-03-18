// Registration Wizard — 4-Step Modal
var currentStep = 1;
var totalSteps = 4;

function openWizard() {
  var backdrop = document.getElementById('wizard-backdrop');
  if (!backdrop) return;
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
  // Focus first input
  setTimeout(function () {
    var firstInput = document.querySelector('#step-1 input');
    if (firstInput) firstInput.focus();
  }, 400);
  // Trap focus
  backdrop.addEventListener('keydown', trapFocus);
}

function closeWizard() {
  var backdrop = document.getElementById('wizard-backdrop');
  if (!backdrop) return;
  backdrop.classList.remove('open');
  document.body.style.overflow = '';
  backdrop.removeEventListener('keydown', trapFocus);
  // Reset to step 1 after transition
  setTimeout(function () {
    goToStep(1);
  }, 300);
}

function wizardNext() {
  if (currentStep < totalSteps) {
    // Basic validation for required fields
    var currentStepEl = document.getElementById('step-' + currentStep);
    var requiredInputs = currentStepEl.querySelectorAll('[required]');
    var valid = true;

    requiredInputs.forEach(function (input) {
      if (!input.value.trim()) {
        input.classList.add('error');
        valid = false;
      } else {
        input.classList.remove('error');
      }
    });

    // Email validation
    var emailInput = currentStepEl.querySelector('input[type="email"]');
    if (emailInput && emailInput.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
      emailInput.classList.add('error');
      valid = false;
    }

    if (!valid) return;

    goToStep(currentStep + 1);
  }
}

function wizardBack() {
  if (currentStep > 1) {
    goToStep(currentStep - 1);
  }
}

function goToStep(step) {
  // Hide current step
  var current = document.getElementById('step-' + currentStep);
  if (current) current.classList.remove('active');

  // Show new step
  currentStep = step;
  var next = document.getElementById('step-' + currentStep);
  if (next) next.classList.add('active');

  // Update progress
  var progressEl = document.getElementById('wizard-progress');
  var currentEl = document.getElementById('wizard-current');
  if (progressEl) progressEl.style.width = (currentStep / totalSteps * 100) + '%';
  if (currentEl) currentEl.textContent = currentStep;

  // Scroll panel to top
  var panel = document.getElementById('wizard-panel');
  if (panel) panel.scrollTop = 0;
}

function trapFocus(e) {
  if (e.key === 'Escape') {
    closeWizard();
    return;
  }

  if (e.key !== 'Tab') return;

  var panel = document.getElementById('wizard-panel');
  var focusable = panel.querySelectorAll('button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])');
  var first = focusable[0];
  var last = focusable[focusable.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

// Close on backdrop click
document.addEventListener('click', function (e) {
  var backdrop = document.getElementById('wizard-backdrop');
  if (e.target === backdrop) {
    closeWizard();
  }
});
