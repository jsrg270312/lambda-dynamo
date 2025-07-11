import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { NodeHttpHandler } from '@smithy/node-http-handler';
import { Agent } from 'https';

//Disable reusing connections, this configuration is just necesary  we work with Dynamo
let configuration = {
    region: process.env.REGION,
    requestHandler: new NodeHttpHandler({
        httpsAgent: new Agent({ keepAlive: false }),
    }),
};

const setDevelopmentConfig = () => {
    configuration = {
        ...configuration,
        endpoint: `http://${process.env.DYNAMO_HOST}:${process.env.DYNAMO_PORT}`,
        credentials: {
            accessKeyId: process.env.DYNAMO_ACCESS_KEY,
            secretAccessKey: process.env.DYNAMO_SECRET_ACCESS_KEY,
        },
    };
};

if (process.env.NODE_ENV === 'development') setDevelopmentConfig();

const dynamoClient = new DynamoDBClient(configuration);
const documentClient = DynamoDBDocumentClient.from(dynamoClient);
export { dynamoClient, documentClient };
