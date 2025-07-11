import container from '../../config/container.js';
import { mapAppErrorToResponse } from '../../shared/errors/mapError.js';
const usecase = container.UpdateTaskUseCase();

export const updateTask = async event => {
    console.log(JSON.stringify(event, null, 2));
    try {
        const { title, description, status } = JSON.parse(event.body);
        const { id } = event.pathParameters;
        const taskUpdated = await usecase.execute(id, {
            title,
            description,
            status,
        });
        return {
            statusCode: 201,
            body: JSON.stringify(taskUpdated),
        };
    } catch (error) {
        return mapAppErrorToResponse(error);
    }
};
