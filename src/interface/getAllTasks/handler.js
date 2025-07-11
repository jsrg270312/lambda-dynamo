import container from '../../config/container.js';
import { mapAppErrorToResponse } from '../../shared/errors/mapError.js';

const useCase = container.getAllTasksUseCase();

export const getAllTasks = async event => {
    console.log(JSON.stringify(event, null, 2), 'Event recived');
    try {
        const tasks = await useCase.execute();
        return {
            statusCode: 200,
            body: JSON.stringify(tasks),
        };
    } catch (error) {
        return mapAppErrorToResponse(error);
    }
};
