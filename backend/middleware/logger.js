const loggerMiddleware = (req, res, next) => {
    const date = new Date().toLocaleString(); 
    console.log(`[${date}] ${req.method} requête reçue sur l'URL : ${req.url} `); 


    next();
}; 

module.exports = loggerMiddleware;