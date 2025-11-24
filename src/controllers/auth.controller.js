const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password required" });
        }

        const existing = await User.findOne({ email });

        if (existing){
            return res.status(400).json({ message: "Email already in use" });
        }

        const hashed = await bcrypt.hash(password, 10);

        const user = await User.create({ 
            name, 
            email, 
            password: hashed 
        });


        const token = jwt.sign({ id: user._id }, 
            process.env.JWT_SECRET, { expiresIn: "7d" });


        return res.status(201).json({ 
            message: "User created", 
            user: { id: user._id, 
            email: user.email, 
            name: user.name }, 
            token });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Server error" });
    }
};


exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password required" });
        }

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid credentials" });

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign({ id: user._id }, 
            process.env.JWT_SECRET, 
            { expiresIn: "7d" });


        return res.json({ message: "Login successful", token, user: { id: user._id, email: user.email, name: user.name } });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Server error" });
    }
};


exports.me = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) return res.status(404).json({ message: "User not found" });

        return res.json({ user });
        
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Server error" });
    }
};