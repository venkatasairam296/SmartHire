export function errorMiddleware(err, req, res, next) {
    let statusCode = Number.isInteger(err.statusCode) ? err.statusCode : 500;

    if(err.code === 11000){
        statusCode = 409;
    }

    if(statusCode < 400 || statusCode > 599) {
        statusCode = 500;
    }

    const isProduction = process.env.NODE_ENV === 'production';

    let message = isProduction ? 'Internal Server Error' : err.message;

    if(statusCode === 409 && err.code === 11000) {
        message = 'Email already exists';
    } else if(statusCode === 500 && isProduction) {
        message = 'Internal Server Error';
    }

    return res.status(statusCode).json({
        success: false,
        message
    });
}