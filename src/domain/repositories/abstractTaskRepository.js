export class AbstractTaskRepository {
    async getTask(id) {
        throw new Error('This method must be implemented');
    }
    async createTask(task) {
        throw new Error('This method must be implemented');
    }
    async getTasks() {
        throw new Error('This method must be implemented');
    }
    async updateTask() {
        throw new Error('This method must be implemented');
    }
    async deleteTask(id) {
        throw new Error('This method must be implemented');
    }
}
