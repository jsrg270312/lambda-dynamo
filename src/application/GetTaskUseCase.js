import { Task } from '../domain/entities/TaskEntity.js';
import { TaskNotFound } from '../domain/Errors.js';

export class GetTaskUseCase {
    constructor(respository) {
        this.taskRepository = respository;
    }

    async execute(id) {
        const task = await this.taskRepository.getTask(id);
        if (typeof task === 'undefined')
            throw new TaskNotFound(`The task with the id: ${id} was not found`);
        const taskEntity = new Task(
            task.id,
            task.title,
            task.description,
            task.status,
        );
        return taskEntity;
    }
}
