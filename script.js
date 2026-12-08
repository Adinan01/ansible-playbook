// script.js

function changeSlide(current, next) {
  if (next > current) {
    const currentSlideEl = document.getElementById('slide-' + current);
    const inputs = currentSlideEl.querySelectorAll('input, select, textarea');

    for (let input of inputs) {
      if (!input.checkValidity()) {
        input.reportValidity();
        return;
      }
    }
  }

  document.getElementById('slide-' + current).classList.remove('active');
  document.getElementById('slide-' + next).classList.add('active');

  document.getElementById('badge-' + current).classList.remove('active');
  document.getElementById('badge-' + next).classList.add('active');
}

// Smooth background submission to Java Servlet
document.getElementById('studentForm').addEventListener('submit', async function (event) {
  event.preventDefault(); // Stop page reload

  const form = event.target;
  const submitBtn = form.querySelector('.btn-submit');
  const originalText = submitBtn.textContent;

  // Disable button while sending
  submitBtn.disabled = true;
  submitBtn.textContent = 'Saving...';

  // Convert form fields to URL-encoded format so request.getParameter() works in Java
  const formData = new URLSearchParams(new FormData(form));

  try {
    const response = await fetch('registerStudent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString()
    });

    const result = await response.json();

    if (response.ok && result.status === 'success') {
      showStatusMessage(result.message, 'success');
      form.reset();
      changeSlide(3, 1); // Return to Slide 1
    } else {
      showStatusMessage(result.message || 'Failed to save student data.', 'error');
    }
  } catch (error) {
    showStatusMessage('Server error: Could not connect to Java backend.', 'error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
});

// Helper to display a neat banner above the form
function showStatusMessage(message, type) {
  let msgBox = document.getElementById('statusMessage');
  
  if (!msgBox) {
    msgBox = document.createElement('div');
    msgBox.id = 'statusMessage';
    msgBox.style.padding = '12px';
    msgBox.style.borderRadius = '8px';
    msgBox.style.marginBottom = '16px';
    msgBox.style.fontSize = '14px';
    msgBox.style.fontWeight = '500';
    msgBox.style.textAlign = 'center';
    document.querySelector('.form-container').insertBefore(msgBox, document.querySelector('.step-indicator'));
  }

  msgBox.textContent = message;
  if (type === 'success') {
    msgBox.style.backgroundColor = '#dcfce7';
    msgBox.style.color = '#166534';
    msgBox.style.border = '1px solid #86efac';
  } else {
    msgBox.style.backgroundColor = '#fee2e2';
    msgBox.style.color = '#991b1b';
    msgBox.style.border = '1px solid #fca5a5';
  }

  // Auto-hide after 5 seconds
  setTimeout(() => {
    msgBox.remove();
  }, 5000);
}

