const AWS = require('aws-sdk');
require('dotenv').config();

const region = process.env.AWS_REGION || 'us-east-1';
const credentials = (process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY)
    ? {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        // session token is only needed for temporary credentials
        sessionToken: process.env.AWS_SESSION_TOKEN,
    }
    : undefined;

AWS.config.update({
    region,
    ...(credentials ? { credentials } : {}),
});

const s3 = new AWS.S3();
const S3_BUCKET = process.env.S3_BUCKET || 'gitdemostorage';

module.exports = {
    s3,
    S3_BUCKET,
};
