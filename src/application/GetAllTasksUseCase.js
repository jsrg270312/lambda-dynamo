import { Task } from '../domain/entities/TaskEntity.js';

export class GetAllTasksUseCase {
    constructor(repository) {
        this.taskRepository = repository;
    }

    async execute() {
        const tasks = await this.taskRepository.getTasks();
        const tasksEntities = tasks.map(
            ({ id, status, title, description }) => {
                return new Task(id, title, description, status);
            },
        );
        return tasksEntities;
    }
}
