const options = {
  method: "POST",
  headers: {
    "X-API-KEY": "REDACTED_API_KEY",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    credentialSubjectSchema: [
      { name: "voterID", type: "string" },
      { name: "age", type: "string" },
      { name: "citizenship", type: "string" },
      { name: "eligibleToVote", type: "bool" }
    ]
  }),
};

fetch("https://staging.crossmint.com/api/unstable/credentials/types", options)
  .then((response) => response.json())
  .then((response) => console.log(response))
  .catch((err) => console.error(err));

  