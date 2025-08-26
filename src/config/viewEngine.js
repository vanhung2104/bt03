import express from 'express';

let configViewEngine = (app) => {
    app.use(express.static('./src/public')); // setup static file
    app.set("view engine", "ejs"); // setup view engine
    app.set("views", "./src/views"); // setup views file
}
module.exports = configViewEngine;