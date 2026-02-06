const mongoose = require('mongoose');

const classSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    assigendclasses : {
      type : String,  
    },
    role : {
      type : String,
      enum : ['student','teacher','admin'],
      default : 'student'
    }
  },
  
  
  { timestamps: true }
);

module.exports = mongoose.model('Class', classSchema);
