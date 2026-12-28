# API Error Format

Proposed common error envelope:

```json
{
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "The requested resource was not found.",
    "request_id": "opaque-correlation-id",
    "details": []
  }
}
```

Rules:
- `code` is stable and machine-readable.
- `message` is safe for the intended client.
- `request_id` supports support/debug tracing.
- `details` must not expose secrets or unnecessary patient information.
- Do not return stack traces in production.
- Document status codes and retryability for each endpoint.
