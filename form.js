form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const dataObject = Object.fromEntries(formData.entries());

  try {
    const response = await fetch('https://your-api-endpoint.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dataObject)
    });

    if (response.ok) {
      console.log('Successfully saved to server!');
      form.reset(); // Clears the form
    }
  } catch (error) {
    console.error('Error saving form:', error);
  }
});