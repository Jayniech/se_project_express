module.exports = (err, req, res, next) => {
    res.status(err.statusCode || 500).send({ message: err.message || 'An error occurred on the server' });
};
