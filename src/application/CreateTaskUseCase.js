import { v4 } from 'uuid';
import { Task } from '../domain/entities/TaskEntity.js';

export class CreateTaskUseCase {
    constructor(repository) {
        this.taskRepository = repository;
    }

    async execute(title, description) {
        const uid = v4();
        const task = new Task(uid, title, description);
        const taskCreated = await this.taskRepository.createTask(task);
        return taskCreated;
    }
}
