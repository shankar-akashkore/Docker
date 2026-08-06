var express = require('express');
var path = require('path');
var fs = require('fs');
var bodyParser = require('body-parser');
var MongoClient = require('mongodb').MongoClient;
var app = express();

app.use(bodyParser.json());

// MongoDB connection details
var mongoUrl = process.env.MONGO_URL || 'mongodb://admin:password@localhost:27018';
var mongoOptions = { useNewUrlParser: true, useUnifiedTopology: true };
var dbName = 'user-account';
var collectionName = 'users';

app.get('/', function (req, res) {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get('/profile-picture', function (req, res) {
    var img = fs.readFileSync('profile-1.jpg');
    res.writeHead(200, { 'Content-Type': 'image/jpg' });
    res.end(img, 'binary');
});

app.post('/update-profile', function (req, res) {
    var userObj = req.body;

    MongoClient.connect(mongoUrl, mongoOptions, function (err, client) {
        if (err) {
            console.log(err);
            return res.status(500).send({ error: 'database connection failed' });
        }

        var db = client.db(dbName);
        userObj['userid'] = 1;

        db.collection(collectionName).updateOne(
            { userid: 1 },
            { $set: userObj },
            { upsert: true },
            function (err, result) {
                client.close();

                if (err) {
                    console.log(err);
                    return res.status(500).send({ error: 'could not save profile' });
                }

                res.send(userObj);
            }
        );
    });
});

app.get('/get-profile', function (req, res) {
    MongoClient.connect(mongoUrl, mongoOptions, function (err, client) {
        if (err) {
            console.log(err);
            return res.status(500).send({ error: 'database connection failed' });
        }

        var db = client.db(dbName);

        db.collection(collectionName).findOne({ userid: 1 }, function (err, result) {
            client.close();

            if (err) {
                console.log(err);
                return res.status(500).send({ error: 'could not read profile' });
            }

            res.send(result ? result : {});
        });
    });
});

app.listen(3000, function () {
    console.log("app listening on port 3000!");
});
