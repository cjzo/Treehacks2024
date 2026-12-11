// originally finale.js (combines next 2 steps: retrieve and verify)

// combinedScript.js
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const retrieveAndVerifyCredential = async () => {
  // Step 1: Retrieve the credential
  const contractAddress = "0x0949BA9675211bcFcE7a3bB8d08cc1dfc0b0B8BD";
  const tokenId = "1";
  const retrieveOptions = {
    method: "GET",
    headers: {
      "X-API-KEY": "REDACTED_API_KEY",
    },
  };

  let credentialData;
  try {
    const response = await fetch(`https://staging.crossmint.com/api/unstable/nfts/polygon:${contractAddress}:${tokenId}/credentials`, retrieveOptions);
    credentialData = await response.json();
  } catch (error) {
    console.error("Error retrieving credential:", error);
    return;
  }

  // Step 2: Verify the credential
  const verifyOptions = {
    method: "POST",
    headers: {
      "X-API-KEY": "REDACTED_API_KEY",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ credential: credentialData }), // Include the retrieved credential data
  };

  try {
    const verifyResponse = await fetch("https://staging.crossmint.com/api/unstable/credentials/verify", verifyOptions);
    const verifyResult = await verifyResponse.json();
    
    const result = verifyResult;
    const resultString = JSON.stringify(result, null, 2);

    const fs = require('fs');
    fs.writeFileSync('output.txt', resultString);

    console.log("Credential verification result:", verifyResult);
  } catch (error) {
    console.error("Error verifying credential:", error);
  }
};

// Call the function to retrieve and verify the credential
retrieveAndVerifyCredential();
