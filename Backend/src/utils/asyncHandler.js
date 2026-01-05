const asyncHandler =(requestHandler) =>{
    return async (req, res, next) =>{
try {
    await requestHandler(req, res, next)
} catch (err) {
        // console.error("Error in asyncHandler:", err);
    res.status(err.statusCode  || 500).json({
        success: false,
        message: err.message
    })
}
    }
}
export { asyncHandler }
