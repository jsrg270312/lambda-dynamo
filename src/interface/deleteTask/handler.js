import container from '../../shared/container.js';
import { mapAppErrorToResponse } from '../../shared/errors/mapError.js';

const useCase = container.deleteTaskUseCase();

export const deleteTask = async event => {
    console.log(JSON.stringify(event, null, 2), 'Event recived');
    try {
        const { id } = event.pathParameters;
        await useCase.execute(id);
        return { statusCode: 204 };
    } catch (error) {
        return mapAppErrorToResponse(error);
    }
};
