// Minimal client-side validation enhancements
function attachValidation(form, onValid){
    form.addEventListener("submit", e => {
      if (!form.checkValidity()){
        e.preventDefault();
        form.querySelectorAll(":invalid")[0]?.focus();
      } else if (onValid){
        e.preventDefault();
        onValid(new FormData(form));
      }
    });
  }
  document.addEventListener("DOMContentLoaded", () => {
    // Appointment form
    const appt = document.getElementById("appointment-form");
    if (appt){
      const status = document.getElementById("appointment-status");
      attachValidation(appt, async (fd) => {
        status.textContent = "Sending…";
        try{
          await window.sendEmail("appointment", fd);
          status.textContent = "Thanks! We received your request.";
          appt.reset();
        }catch(err){
          status.textContent = "Sorry, sending failed. Please try again.";
        }
      });
    }
    // Contact form
    const contact = document.getElementById("contact-form");
    if (contact){
      const status = document.getElementById("contact-status");
      attachValidation(contact, async (fd) => {
        status.textContent = "Sending…";
        try{
          await window.sendEmail("contact", fd);
          status.textContent = "Message sent. We’ll reply soon.";
          contact.reset();
        }catch(err){
          status.textContent = "Sorry, sending failed. Please try again.";
        }
      });
    }
  });
  