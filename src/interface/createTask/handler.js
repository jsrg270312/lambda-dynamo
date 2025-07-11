import container from '../../config/container.js';
const useCase = container.createTaskUseCase();

export const createTask = async event => {
    console.log(JSON.stringify(event, null, 2), 'Event recived');
    try {
        const { title, description } = JSON.parse(event.body);
        const taskCreated = await useCase.execute(title, description);
        return {
            statusCode: 201,
            body: JSON.stringify(taskCreated),
        };
    } catch (error) {
        return mapAppErrorToResponse(error);
    }
};
