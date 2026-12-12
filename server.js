const express = require('express');
const fs = require('fs');
const { request } = require('http');
const path = require('path');

const app = express();
const PORT = 3000;


app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (request, reponse) => {

    const jsonFilePath = path.join(__dirname, 'data', 'cvData.json');

    fs.readFile(jsonFilePath, (error, dataFromFile) => {
        if(error) {
            console.error('Failed to read from file', error);
            return reponse.status(500).send('Failed to read forn file.');
        }

        const jsonData = JSON.parse(dataFromFile);
        reponse.render('index', {name: jsonData} );
        
        //console.log(jsonData);
        //reponse.json(JSON.parse(dataFromFile));


    })

});


app.listen(PORT, () => {
    console.log('Server is running on port: ' + PORT);
});