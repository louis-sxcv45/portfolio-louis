AOS.init({
    duration: 1000,
    once: true,
  });

  function setActiveNavbar() {
    const sections = ["home", "about", "education","experience" ,"portfolio", "contact"];
    const scrollPos = window.scrollY + 100;
    
    let activeSection = "home";

    sections.forEach(id => {
      const section = document.getElementById(id);
      if (section) {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPos >= sectionTop - 200 && scrollPos < sectionTop + sectionHeight - 200) {
          activeSection = id;
        }
      }
    });

    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${activeSection}`) {
        link.classList.add('active');
      }
    });
  }

  let userSelectedTab = false; // Track if user manually selected a tab
  let lastActiveTab = null; // Store the last active tab
  
  function setActivePortfolioTab() {
    const portfolioSection = document.getElementById('portfolio');
    const scrollPos = window.scrollY + 150;
    
    if (portfolioSection) {
      const sectionTop = portfolioSection.offsetTop;
      const sectionHeight = portfolioSection.offsetHeight;
      
      if (scrollPos >= sectionTop - 200 && scrollPos < sectionTop + sectionHeight - 200) {
        const currentActiveTab = document.querySelector('#portfolioTabs .nav-link.active');
        
        if (!currentActiveTab && lastActiveTab) {
          const lastTab = document.getElementById(lastActiveTab + '-tab');
          const lastContent = document.getElementById(lastActiveTab);
          
          if (lastTab && lastContent) {
            document.querySelectorAll('#portfolioTabs .nav-link').forEach(tab => {
              tab.classList.remove('active');
            });
            document.querySelectorAll('#portfolioTabContent .tab-pane').forEach(pane => {
              pane.classList.remove('show', 'active');
            });
            
            lastTab.classList.add('active');
            lastContent.classList.add('show', 'active');
          }
        } else if (!currentActiveTab && !lastActiveTab) {
          const projectsTab = document.getElementById('projects-tab');
          const projectsContent = document.getElementById('projects');
          
          if (projectsTab && projectsContent) {
            document.querySelectorAll('#portfolioTabs .nav-link').forEach(tab => {
              tab.classList.remove('active');
            });
            document.querySelectorAll('#portfolioTabContent .tab-pane').forEach(pane => {
              pane.classList.remove('show', 'active');
            });
            
            projectsTab.classList.add('active');
            projectsContent.classList.add('show', 'active');
            lastActiveTab = 'projects';
          }
        }
      }
      // Tidak reset userSelectedTab atau lastActiveTab ketika keluar dari section
    }
  }

  document.querySelectorAll('#portfolioTabs .nav-link').forEach(tab => {
    tab.addEventListener('click', function() {
      userSelectedTab = true;
      
      const target = this.getAttribute('data-bs-target');
      if (target) {
        lastActiveTab = target.substring(1);
      }
    });
  });

  document.addEventListener('shown.bs.tab', function (e) {
    if (e.target.closest('#portfolioTabs')) {
      const target = e.target.getAttribute('data-bs-target');
      if (target) {
        lastActiveTab = target.substring(1);
        userSelectedTab = true;
      }
    }
  });

  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      document.querySelectorAll('.navbar-nav .nav-link').forEach(l => l.classList.remove('active'));
      this.classList.add('active');
      
      const targetId = this.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      
      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
        
        if (targetId === 'portfolio') {
          setTimeout(() => {
            const activeTab = document.querySelector('#portfolioTabs .nav-link.active');
            
            if (!activeTab || !lastActiveTab) {
              const projectsTab = document.getElementById('projects-tab');
              const projectsContent = document.getElementById('projects');
              
              document.querySelectorAll('#portfolioTabs .nav-link').forEach(tab => {
                tab.classList.remove('active');
              });
              document.querySelectorAll('#portfolioTabContent .tab-pane').forEach(pane => {
                pane.classList.remove('show', 'active');
              });
              
              projectsTab.classList.add('active');
              projectsContent.classList.add('show', 'active');
              lastActiveTab = 'projects';
            }
          }, 300);
        }
      }
      
      const navbarCollapse = document.querySelector('.navbar-collapse');
      if (navbarCollapse.classList.contains('show')) {
        navbarCollapse.classList.remove('show');
      }
    });
  });

  window.addEventListener('scroll', function() {
    setActiveNavbar();
    setActivePortfolioTab();
  });

  document.addEventListener('DOMContentLoaded', function() {
    setActiveNavbar();
    
    const projectsTab = document.getElementById('projects-tab');
    const projectsContent = document.getElementById('projects');
    
    if (projectsTab && projectsContent) {
      projectsTab.classList.add('active');
      projectsContent.classList.add('show', 'active');
      lastActiveTab = 'projects';
    }
  });

  window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('certificateModal');
    const modalPDF = document.getElementById('certificatePDF');
    const modalImg = document.getElementById('certificateImage');
    const modalTitle = document.getElementById('certificateTitle');
    const closeBtn = document.querySelector('.certificate-modal-close');
    const viewButtons = document.querySelectorAll('.view-certificate');

    viewButtons.forEach(button => {
      button.addEventListener('click', function() {
        const certificateSrc = this.getAttribute('data-certificate');
        const certificateTitle = this.closest('.certificate-card').querySelector('h4').textContent;
        
        modalTitle.textContent = certificateTitle;
        
        if (certificateSrc.toLowerCase().endsWith('.pdf')) {
          modalPDF.src = certificateSrc + '#toolbar=0&navpanes=0&scrollbar=0&view=FitH';
          modalPDF.style.display = 'block';
          modalImg.style.display = 'none';
        } else {
          modalImg.src = certificateSrc;
          modalImg.style.display = 'block';
          modalPDF.style.display = 'none';
        }
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
      });
    });

    closeBtn.addEventListener('click', function() {
      modal.style.display = 'none';
      modalPDF.src = ''; // Clear PDF to stop loading
      document.body.style.overflow = 'auto'; // Restore scroll
    });

    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        modal.style.display = 'none';
        modalPDF.src = ''; // Clear PDF to stop loading
        document.body.style.overflow = 'auto';
      }
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
        modalPDF.src = ''; // Clear PDF to stop loading
        document.body.style.overflow = 'auto';
      }
    });
  });
  // Simple form handling for focus states
  document.querySelectorAll('.form-control-custom').forEach(input => {
    input.addEventListener('focus', function() {
      this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
      if (!this.value.trim()) {
        this.parentElement.classList.remove('focused');
        this.parentElement.classList.remove('has-content');
      } else {
        this.parentElement.classList.add('has-content');
      }
    });
    
    if (input.value.trim()) {
      input.parentElement.classList.add('has-content');
    }
    
    input.addEventListener('input', function() {
      if (this.value.trim()) {
        this.parentElement.classList.add('has-content');
      } else {
        this.parentElement.classList.remove('has-content');
      }
    });
  });

  // Toast notification function
  function showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toastContainer');
    
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    
    const icon = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
    const bgColor = type === 'success' ? 'var(--gradient-primary)' : 'linear-gradient(135deg, #ef4444, #dc2626)';
    
    toast.innerHTML = `
      <i class="${icon}"></i>
      <span class="toast-message">${message}</span>
      <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    toast.style.background = bgColor;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 100);
    
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 5000);
  }

  // Contact form submission with AJAX
  document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    
    if (contactForm && submitBtn) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent default form submission
        
        console.log('Form submission intercepted'); // Debug log
        
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        
        // Show loading state
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline-block';
        submitBtn.disabled = true;
        
        // Get form data
        const formData = new FormData(contactForm);
        
        // Debug: Log form data
        console.log('Form data being sent:');
        for (let [key, value] of formData.entries()) {
          console.log(key, value);
        }
        
        // Submit form using fetch
        fetch(contactForm.action, {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        })
        .then(response => {
          console.log('Response status:', response.status); // Debug log
          
          if (response.ok) {
            // Success
            console.log('Form submitted successfully!'); // Debug log
            showToast('Message sent successfully! I\'ll get back to you soon.', 'success');
            contactForm.reset();
            
            // Reset form states
            document.querySelectorAll('.form-group').forEach(group => {
              group.classList.remove('focused');
              group.classList.remove('has-content');
            });
          } else {
            // Handle Formspree validation errors
            return response.json().then(data => {
              if (data.errors) {
                const errorMessages = data.errors.map(error => error.message).join(', ');
                throw new Error(errorMessages);
              } else {
                throw new Error('Failed to send message');
              }
            });
          }
        })
        .catch(error => {
          console.error('Error:', error);
          showToast('Failed to send message. Please try again or contact me directly.', 'error');
        })
        .finally(() => {
          // Reset button state
          btnText.style.display = 'inline-block';
          btnLoading.style.display = 'none';
          submitBtn.disabled = false;
        });
      });
    }
  });

  function openEmail() {
    const email = 'louisginting54@gmail.com';
    
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
      const gmailApp = `googlegmail://co?to=${email}`;
      const mailto = `mailto:${email}`;
      
      window.location.href = gmailApp;

      setTimeout(() => {
        window.location.href = mailto;
      }, 500);
    } else {
      const gmailWeb = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;
      window.open(gmailWeb, '_blank');
    }
  }