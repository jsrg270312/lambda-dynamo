import { Task } from '../domain/entities/TaskEntity.js';
import { TaskNotFound } from '../domain/Errors.js';

export class UpdateTaskUseCase {
    constructor(repository) {
        this.taskRepository = repository;
    }

    async execute(id, body) {
        const taskUpdated = await this.taskRepository.updateTask(id, body);
        if (!taskUpdated)
            throw new TaskNotFound(`The task with the id: ${id} was not found`);
        const taskEntity = new Task(
            taskUpdated.id,
            taskUpdated.title,
            taskUpdated.description,
            taskUpdated.status,
        );
        return taskEntity;
    }
}
