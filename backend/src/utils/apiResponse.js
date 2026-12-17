export const success = (res, data, message = 'Success', status = 200) => res.status(status).json({ success: true, message, data });
export class ApiError extends Error {
  constructor(status, message, errorCode = 'REQUEST_FAILED') { super(message); this.status = status; this.errorCode = errorCode; }
}
