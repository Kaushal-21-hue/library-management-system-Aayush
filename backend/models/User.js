import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    userFullName: {
        type: String,
        required: true,
    },

    email: {
        type: String,
        required: true,
        unique: true,
    },

    password: {
        type: String,
        required: true,
    },

    userType: {
        type: String,
        required: true,
        enum: ["Student", "Staff"],
    },

    admissionId: {
        type: String,
        default: "",
    },

    employeeId: {
        type: String,
        default: "",
    },

    mobileNumber: {
        type: String,
        default: "",
    },

    age: {
        type: Number,
        default: null,
    },

    gender: {
        type: String,
        default: "",
    },

    dob: {
        type: String,
        default: "",
    },

    address: {
        type: String,
        default: "",
    },

    activeTransactions: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "BookTransaction",
    }],

    prevTransactions: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "BookTransaction",
    }],
},
    { timestamps: true }
);

export default mongoose.model("User", UserSchema);
