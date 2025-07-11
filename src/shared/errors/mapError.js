import { AppError } from './AppError.js';

export function mapAppErrorToResponse(error) {
    console.error(error);
    if (error instanceof AppError) {
        return {
            statusCode: error.code,
            body: JSON.stringify({
                ...error,
            }),
        };
    }
    return {
        statusCode: 500,
        body: JSON.stringify({
            title: 'Internal Server Error',
            type: 'Unexpected Error',
            detail: 'Something went wrong.',
        }),
    };
}
