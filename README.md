# BFHL API (Node.js + Express)

Implements BFHL-style endpoints with best practices (controllers, routes, middleware, validation).

## Endpoints

- `GET /bfhl` → `{ "operation_code": 1 }`
- `POST /bfhl` with body:
  ```json
  { "data": ["M","1","334","4","z","A","b","x","-7"," ","12.3","#"] }
  ```

### Example Response
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email_id": "john.doe@vit.edu",
  "roll_no": "21BCE0000",
  "numbers": ["1","334","4","-7"],
  "alphabets": ["M","z","A","b","x"],
  "highest_lowercase_alphabet": ["z"]
}
```

## Run locally

```bash
npm i
npm run dev
# Server: http://localhost:3000
```

Update your user details in `src/config/constants.js`.
