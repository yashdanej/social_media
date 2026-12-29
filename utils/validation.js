export const validation = (schema, type = "body") => (req, res, next) => {
    const data = req[type];
    console.log('data', data)
    const {error} = schema.validate(data, {
        abortEarly: false,
    });
    const newError = new Error();
    if(error){
        newError.statusCode = 422,
        newError.message = "Validation error",
        newError.error = error.details.map(e => e.message);
        console.log("newerror", newError);
        return next(newError);
    }
    next();
}