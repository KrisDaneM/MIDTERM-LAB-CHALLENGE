const express = require('express');
const path = require('path');

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/submit_form', (req, res) => {
    const data = req.body;
    let specialization = data.specialization || [];
    if (!Array.isArray(specialization)) specialization = [specialization];

    res.send(`
        <h2>Form Submission Result</h2>
        <p><b>First Name:</b> ${data.first_name}</p>
        <p><b>Last Name:</b> ${data.last_name}</p>
        <p><b>Gender:</b> ${data.gender}</p>
        <p><b>Development Specialization:</b> ${specialization.join(', ') || '—'}</p>
        <p><b>Email:</b> ${data.email}</p>
        <p><b>Date of Birth:</b> ${data.dob}</p>
        <p><b>Country:</b> ${data.country}</p>
    `);
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
