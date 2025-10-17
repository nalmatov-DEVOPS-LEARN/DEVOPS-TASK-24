function handleSubmit(e) {
  e.preventDefault();
  const endpoint = document.getElementById('endpoint').value;
  const name = document.getElementById('name').value;

  fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name: name })
  })
  .then(response => response.text())
  .then(data => {
    const message = JSON.parse(data)['system-response'];
    document.getElementById('response').value = message;
  })
  .catch(error => {
    document.getElementById('response').value = "Error: " + error;
  });
}