curl --request POST \
  --url https://api.circle.com/v1/w3s/compliance/screening/addresses \
  --header 'Content-Type: application/json' \
  --header 'authorization: Bearer
 TEST_API_KEY:617247463f5d53c13a38e6ca04c7e317:74aad8ff29c3db0e830f921cd2900c12'\
  --data '
{
  "idempotencyKey": "e3509a85-9b42-4cfa-8f7d-f3484b9a9243",
  "address": "0x70997970c51812dc3a010c7d01b50e0d17dc79c8",
  "chain": "ETH-SEPOLIA"
}
'