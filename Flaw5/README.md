
# FinCore Enterprise – Flaw 5

## Broken JWT and Permissive CORS

This project demonstrates insecure JWT authentication
and permissive Cross-Origin Resource Sharing (CORS)
configurations in a simulated FinCore API Gateway.

## Technologies Used

- Node.js
- Express.js
- JSON Web Token (JWT)
- CORS
- RSA Digital Signature (RS256)

## Installation

npm install

## Running the Application

Terminal 1 – Vulnerable API Gateway:

node vulnerable.js

Terminal 2 – Secure API Gateway:

node secure.js

## Security Testing

node security-test.js

node api-test.js

node jwt-rejection-test.js

## Security Improvements

- Cryptographic JWT signature verification
- RS256 algorithm allowlisting
- Token expiration validation
- Issuer and audience validation
- Strict CORS origin allowlisting
- Rejection of invalid JWTs

## Disclaimer

This project is developed for educational purposes
under TTTN3133 Secure Programming. All financial
information is simulated using dummy data within
a local testing environment.
