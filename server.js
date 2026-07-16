const mysql = require('mysql2');
const express = require('express');
const path = require('path');

const app = express();

console.log("SERVER STARTED");
console.log("Running file:", __filename);

// MySQL Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: '5c8_db'
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err);
    } else {
        console.log("Connected to MySQL");
    }
});

// Middleware
app.use(express.json());

/*
 * ROOT ROUTE
 * Opening http://localhost:3000/
 * will automatically load registration.html
 */
app.get("/", (req, res) => {
    console.log("ROOT ROUTE HIT");
    res.sendFile(path.join(__dirname, "registration.html"));
});

// Serve static files
app.use(express.static(__dirname));

// Registration Route
app.post("/register", (req, res) => {

    const {
        first_name,
        last_name,
        email,
        phone,
        gender,
        dob,
        address,
        college,
        branch,
        roll_number,
        event_name
    } = req.body;

    const checkSql =
        "SELECT id FROM users WHERE email = ?";

    db.query(checkSql, [email], (err, result) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                message: "Database Error"
            });
        }

        if (result.length > 0) {
            return res.status(400).json({
                message: "User already registered!"
            });
        }

        const insertSql = `
            INSERT INTO users (
                first_name,
                last_name,
                email,
                phone,
                gender,
                dob,
                address,
                college,
                branch,
                roll_number,
                event_name
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const values = [
            first_name,
            last_name,
            email,
            phone,
            gender,
            dob,
            address,
            college,
            branch,
            roll_number,
            event_name
        ];

        db.query(insertSql, values, (err) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Registration Failed!"
                });
            }

            res.json({
                message: "Registration Successful!"
            });
        });
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});