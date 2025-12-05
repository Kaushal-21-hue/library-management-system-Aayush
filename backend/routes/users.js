import express from "express";
import User from "../models/User.js";
import BookTransaction from "../models/BookTransaction.js";

const router = express.Router();

/* -------- GET USER DETAILS -------- */
router.get("/getuser/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .populate("activeTransactions")   // populate transactions
            .populate("prevTransactions");
        if (!user) return res.status(404).json("User not found");
        res.status(200).json(user);
    } catch (err) {
        res.status(500).json(err);
    }
});

/* -------- UPDATE USER PROFILE -------- */
router.put("/update/:id", async (req, res) => {
    const { age, gender, dob, address } = req.body;
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            { age, gender, dob, address },
            { new: true, runValidators: true }
        );
        if (!updatedUser) return res.status(404).json("User not found");
        res.status(200).json(updatedUser);
    } catch (err) {
        res.status(500).json(err);
    }
});

/* -------- ISSUE A BOOK -------- */
router.post("/issue/:id", async (req, res) => {
    const { bookName, fromDate, toDate } = req.body;
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json("User not found");

        const transaction = new BookTransaction({
            bookName,
            transactionType: "Issued",
            fromDate,
            toDate
        });

        await transaction.save();
        user.activeTransactions.push(transaction._id);
        await user.save();

        res.status(200).json({ message: "Book issued successfully", user });
    } catch (err) {
        res.status(500).json(err);
    }
});

/* -------- RESERVE A BOOK -------- */
router.post("/reserve/:id", async (req, res) => {
    const { bookName, fromDate, toDate } = req.body;
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json("User not found");

        const transaction = new BookTransaction({
            bookName,
            transactionType: "Reserved",
            fromDate,
            toDate
        });

        await transaction.save();
        user.activeTransactions.push(transaction._id);
        await user.save();

        res.status(200).json({ message: "Book reserved successfully", user });
    } catch (err) {
        res.status(500).json(err);
    }
});

/* -------- RETURN BOOK (MOVE TO HISTORY) -------- */
router.post("/return/:id", async (req, res) => {
    const { transactionId, returnDate } = req.body;

    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json("User not found");

        const transaction = await BookTransaction.findById(transactionId);
        if (!transaction) return res.status(404).json("Transaction not found");

        transaction.returnDate = returnDate;
        await transaction.save();

        // Move from active to prevTransactions
        user.prevTransactions.push(transaction._id);
        user.activeTransactions = user.activeTransactions.filter(
            (tId) => tId.toString() !== transactionId
        );

        await user.save();
        res.status(200).json({ message: "Book returned successfully", user });
    } catch (err) {
        res.status(500).json(err);
    }
});

export default router;
