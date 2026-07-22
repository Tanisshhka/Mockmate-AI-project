module.exports = (req, res) => {
    res.status(200).json({
        status: 'ok',
        service: 'MockMate API',
        timestamp: new Date().toISOString(),
    });
};
