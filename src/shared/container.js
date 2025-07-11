import { CreateTaskUseCase } from '../application/CreateTaskUseCase.js';
import { DeleteTaskUseCase } from '../application/DeleteTaskUseCase.js';
import { GetAllTasksUseCase } from '../application/GetAllTasksUseCase.js';
import { GetTaskUseCase } from '../application/GetTaskUseCase.js';
import { UpdateTaskUseCase } from '../application/UpdateTaskUseCase.js';
import { documentClient } from '../infrastructure/database/dynamoClient.js';
import { TaskRepositoryImpl } from '../infrastructure/repositories/taskRepository.js';

const taskRepository = new TaskRepositoryImpl(
    documentClient,
    process.env.DYNAMO_TABLE_NAME,
);

const container = {
    createTaskUseCase: () => new CreateTaskUseCase(taskRepository),
    getTaskUseCase: () => new GetTaskUseCase(taskRepository),
    getAllTasksUseCase: () => new GetAllTasksUseCase(taskRepository),
    deleteTaskUseCase: () => new DeleteTaskUseCase(taskRepository),
    UpdateTaskUseCase: () => new UpdateTaskUseCase(taskRepository),
};

export default container;
