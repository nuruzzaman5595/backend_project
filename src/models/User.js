const mongoose = requuire('mongosse');
const { Schema } = mongoose;
const bcrypt = require('bcryptjs');


const userSchema = new Schema({
    name:{
        type: String,
        required: [true, 'Name is required'],
        trim:true,
        minlength: 2
    },
    email:{
        type: String,
        required: [ true, 'Email is required'],
        unique: true,
        trim: true,
    },
    phone:{
        type: String,
        unique: true,

    },
    password:{
        type: String,
        required:[true,'password is required'],
        minlength: 8,
        select: false
    },
    role:{
        type: String,
        enum:['Customer', 'Vendor', 'Admin'],
        default: 'Customer'
    },
    isEmailVerifieD:{
        type: Boolean,
        default: false
    },
    refreshToken:{
        token: String,
        createdAt:{ 
            type: Date, defult: Date.now,

        }
    }
},{timestamps: true});

// passward Hash
userSchema.pre('save', async function(next){
   if(!this.isModified('password')) return next();
   
   const salt = await bcrypt.genSalt(10);
   this.password = await bcrypt.hash(this.password, salt)
 next();
});

// compare password
userSchema.methods.comparePassword = async function (candidatePassword){
    return await bcrypt.compare(candidatePassword, this.password)
}