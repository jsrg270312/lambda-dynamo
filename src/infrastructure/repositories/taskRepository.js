import {
    GetCommand,
    PutCommand,
    ScanCommand,
    DeleteCommand,
    UpdateCommand,
} from '@aws-sdk/lib-dynamodb';
import { AbstractTaskRepository } from '../../domain/repositories/abstractTaskRepository.js';
import { InternalServerError } from '../../shared/errors/AppError.js';

export class TaskRepositoryImpl extends AbstractTaskRepository {
    constructor(docClient, tableName) {
        super();
        this.docClient = docClient;
        this.tableName = tableName;
    }

    async createTask(task) {
        try {
            const command = new PutCommand({
                TableName: this.tableName,
                Item: task,
                ReturnValues: 'ALL_OLD',
            });
            const response = await this.docClient.send(command);
            return task;
        } catch (error) {
            console.error(error);
            throw new InternalServerError();
        }
    }

    async getTasks() {
        try {
            const command = new ScanCommand({
                TableName: this.tableName,
                ProjectionExpression: 'id, title, description, #S',
                ExpressionAttributeNames: { '#S': 'status' },
            });
            const { Items } = await this.docClient.send(command);
            return Items;
        } catch (error) {
            console.error(error);
            throw new InternalServerError();
        }
    }

    async getTask(id) {
        try {
            const command = new GetCommand({
                TableName: this.tableName,
                Key: { id },
                //ProjectionExpression: 'title, description, id',
            });
            const { Item } = await this.docClient.send(command);
            return Item;
        } catch (error) {
            console.error(error);
            throw new InternalServerError();
        }
    }

    async deleteTask(id) {
        try {
            const command = new DeleteCommand({
                TableName: this.tableName,
                Key: { id },
                ConditionExpression: 'attribute_exists(id)',
            });
            await this.docClient.send(command);
            return true;
        } catch (error) {
            console.error(error);
            if (error.name === 'ConditionalCheckFailedException') return false;
            throw new InternalServerError();
        }
    }

    async updateTask(id, attributes) {
        try {
            const command = this.#createCommandForUpdate(id, attributes);
            const { Attributes } = await this.docClient.send(command);
            return Attributes;
        } catch (error) {
            console.error(error);
            if (error.name === 'ConditionalCheckFailedException') return null;
            throw new InternalServerError();
        }
    }

    #createCommandForUpdate(id, attributes) {
        const expressions = this.#setNamesAndValuesAttributes(attributes);
        const command = new UpdateCommand({
            TableName: this.tableName,
            Key: { id },
            ExpressionAttributeNames: expressions.names,
            ExpressionAttributeValues: expressions.values,
            ReturnValues: 'ALL_NEW',
            ConditionExpression: 'attribute_exists(id)',
            UpdateExpression: expressions.condition,
        });
        return command;
    }

    #setNamesAndValuesAttributes(attributes) {
        const updateExpressions = [];
        let expressions = {
            names: {},
            values: {},
            condition: 'SET ',
        };
        for (const key in attributes) {
            expressions.names[`#${key}`] = key;
            expressions.values[`:${key}`] = attributes[key];
            updateExpressions.push(`#${key} = :${key}`);
        }
        expressions.condition += updateExpressions.join(', ');
        return expressions;
    }
}
