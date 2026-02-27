require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

const messageSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String
});
const Message = mongoose.model('Message', messageSchema);

app.post('/api/contact', async (req, res) => {
    try {
        const message = new Message(req.body);
        await message.save();
        res.json({ message: 'Message saved!' });
    } catch (err) {
        res.status(500).json({ message: 'Error' });
    }
});

app.listen(process.env.PORT || 3000, () => console.log('Server running'));