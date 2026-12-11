
  const contactForm = document.querySelector<HTMLFormElement>("#contact-form");
  const statusText = document.querySelector<HTMLParagraphElement>("#form-status");
  const submitBtn = contactForm?.querySelector<HTMLButtonElement>(".submit-button");

  contactForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    if (submitBtn) submitBtn.disabled = true;
    if (statusText) statusText.textContent = "Sending your message...";

    const formData = new FormData(contactForm);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        if (statusText) {
          statusText.textContent = "Thank you! Your message has been sent to Homecity FC.";
          statusText.style.color = "green";
        }
        contactForm.reset();
      } else {
        if (statusText) {
          statusText.textContent = result.message || "Something went wrong. Please try again.";
          statusText.style.color = "red";
        }
      }
    } catch (error) {
      if (statusText) {
        statusText.textContent = "Network error. Please check your connection and try again.";
        statusText.style.color = "red";
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
