export class AppError extends Error {
    constructor(code, type, detail) {
        super(detail);
        this.code = code;
        this.type = type;
        this.detail = detail;
        Error.captureStackTrace(this, this.constructor);
    }
}

export class BadRequest extends AppError {
    constructor(detail = '') {
        super(400, 'Bad request', detail);
    }
}

export class NotFound extends AppError {
    constructor(detail = 'Resource not found') {
        super(404, 'Not found', detail);
    }
}

export class InternalServerError extends AppError {
    constructor(detail = 'Unexpected error') {
        super(500, 'InternalServerError', detail);
    }
}
