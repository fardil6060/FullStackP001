import express from 'express';
const app = express();
const port = process.env.PORT || 3000;
app.get(`/`,(req, res) =>{
    res.send(`<h1>Let's fucking go</h1>`);
});

app.get('/api/joke',(req, res) =>{
    let joke = [
        {
            id : 1,
            title : `1st joke`,
            content : `I love you`
        },

        {
            id : 2,
            title : `2nd joke`,
            content : `Ami tomk cahra bachbona`
        },

        {
            id : 3,
            title : `3rd Joke`,
            content : `tomk chara ami r kau k valobasi na`
        },

        {
            id : 4,
            title : `4th joke`,
            content : `Khalato vai call disilo`
        }
    ];
    res.send(joke);
});

app.listen(port, () =>{
    console.log(`Server at http://localhost:${port}`);
});