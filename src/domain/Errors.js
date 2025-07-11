import { AppError } from '../shared/errors/AppError.js';

export class TaskNotFound extends AppError {
    constructor(detail = 'Task not found') {
        super(404, 'Not Found', detail);
    }
}
