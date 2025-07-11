import container from '../../shared/container.js';
import { mapAppErrorToResponse } from '../../shared/errors/mapError.js';

const useCase = container.getTaskUseCase();

export const getTask = async event => {
    console.log(JSON.stringify(event, null, 2), 'Event recived');
    try {
        const { id } = event.pathParameters;
        const task = await useCase.execute(id);
        return {
            statusCode: 200,
            body: JSON.stringify(task),
        };
    } catch (error) {
        return mapAppErrorToResponse(error);
    }
};
