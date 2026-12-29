export const globalErrorHandler = (err, req, res, next) => {
    console.log('errerrerrerr', err);
    return res.status(err.statusCode).json({
        success: false,
        message: err.message,
        error: err.error
    });
}

export const sendError = (message, err, status) => {
    let error = new Error();
    error.statusCode = status;
    error.message = message;
    error.error = err;
    return error;
}