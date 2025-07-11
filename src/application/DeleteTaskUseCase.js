import { TaskNotFound } from '../domain/Errors.js';

export class DeleteTaskUseCase {
    constructor(repository) {
        this.taskRepository = repository;
    }

    async execute(id) {
        const deleted = await this.taskRepository.deleteTask(id);
        if (!deleted)
            throw new TaskNotFound(
                `The task with the id: ${id} was not found.`,
            );
    }
}
