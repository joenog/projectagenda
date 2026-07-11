const mongoose = require('mongoose');
const validator = require('validator');
const bcryptjs = require('bcryptjs');

const LoginSchema = new mongoose.Schema({
  email: { type: String, required: true },
  password: { type: String, required: true }
});

const LoginModel = mongoose.model('Login', LoginSchema);
// Class to handle user login and registration
class Login {
  constructor(body) {
    this.body = body;
    this.errors = [];
    this.user = null;
  }

  async login() {
    this.validate();
    if (this.errors.length > 0) return;
     this.user = await LoginModel.findOne({ email: this.body.email });

    if (!this.user) {
      this.errors.push('User does not exist');
      return;
    };

    if (!bcryptjs.compareSync(this.body.password, this.user.password)) {
      this.errors.push('Invalid password');
      return;
    }

  }

  // Method to register a new user
  async register() {
    this.validate();
    if (this.errors.length > 0) return;

    await this.userExists();

    if (this.errors.length > 0) return;

    const salt = bcryptjs.genSaltSync();
    this.body.password = bcryptjs.hashSync(this.body.password, salt);

    this.user = await LoginModel.create(this.body);
  }

    async userExists() {
      this.user = await LoginModel.findOne({ email: this.body.email });
      if (this.user) this.errors.push('User already exists');
    }

  validate() { // Method to validate the input data
    this.cleanUp();

    if (!this.body.email) this.errors.push('Email is required');
    if (!this.body.password) this.errors.push('Password is required');
    
    if (this.body.email && !validator.isEmail(this.body.email)) this.errors.push('Invalid email');
    if (this.body.password && (this.body.password.length < 4 || this.body.password.length > 50)) {
      this.errors.push('Password must be between 4 and 50 characters');
    }
  }

  cleanUp() {// Method to clean up the input data
    for (const key in this.body) {
      if (typeof this.body[key] !== 'string') {
        this.body[key] = '';
      }
    }

    this.body = {
      email: this.body.email,
      password: this.body.password
    }
  }
};

module.exports = Login;
