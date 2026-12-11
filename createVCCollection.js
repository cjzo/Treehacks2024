const options = {
  method: "POST",
  headers: {
    "X-API-KEY": "REDACTED_API_KEY", // Replace with your actual API key
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    chain: "polygon",
    credentials: {
      type: "urn:uuid:7d2c35d9-6b14-49e5-bb6d-3966c11c597b" // Replace with the ID obtained after creating a credential type
    },
    metadata: {
      name: "Voter Verification Credentials 2024", // Example name, adjust as needed
      description: "Collection of verifiable credentials for voter authentication in the 2024 elections." // Example description, adjust as needed
    }
  }),
};

fetch("https://staging.crossmint.com/api/unstable/collections/", options)
  .then((response) => response.json())
  .then((response) => console.log(response))
  .catch((err) => console.error(err));
