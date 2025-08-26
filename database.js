
const mongoose = require('mongoose');
const db = async ()=> {
    try {
        
        await mongoose.connect("mongodb+srv://gopisahu480:Gopi123@cluster0.o2oqao1.mongodb.net/golden_hours?retryWrites=true&w=majority&appName=Cluster0")
        console.log('MongoDB connected');
        
    } catch (error) {
        console.log(error);
        
    }
}

module.exports = db;