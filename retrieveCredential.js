const contractAddress = "0x0949BA9675211bcFcE7a3bB8d08cc1dfc0b0B8BD";
const tokenId = "1";
const options = {
  method: "GET",
  headers: {
    "X-API-KEY": "REDACTED_API_KEY",
  },
};

fetch(
  `https://staging.crossmint.com/api/unstable/nfts/polygon:${contractAddress}:${tokenId}/credentials`,
  options
)
  .then((response) => response.json())
  .then((response) => console.log(JSON.stringify(response)))
  .catch((err) => console.error(err));
