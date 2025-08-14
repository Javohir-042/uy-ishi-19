export const SuccessRes = (reply,data = {}, statusCode = 200) => {
    return reply.code(statusCode).send({
        statusCode: 201,
        message: 'success',
        data
    });
}