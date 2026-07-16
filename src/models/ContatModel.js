const mongoose = require("mongoose");
const validator = require("validator");

const ContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  surname: { type: String, required: false, default: "" },
  email: { type: String, required: false, default: "" },
  phone: { type: String, required: false, default: "" },
  created: { type: Date, default: Date.now },
});

const ContactModel = mongoose.model("Contact", ContactSchema);

class Contact {
  constructor(body) {
    this.body = body;
    this.errors = [];
    this.contact = null;
  }

  static async searchById(id) {
    if (!id) return null;
    return ContactModel.findById(id);
  }

  async register() {
    this.validate();

    if (this.errors.length > 0) return;

    this.contact = await ContactModel.create({
      name: this.body.name,
      surname: this.body.surname,
      email: this.body.email,
      phone: this.body.phone,
    });
  }

  validate() {
    this.cleanUp();

    if (this.body.email && !validator.isEmail(this.body.email)) {
      this.errors.push("Invalid email");
    }

    if (!this.body.name) {
      this.errors.push("Name is required!");
    }

    if (!this.body.email && !this.body.phone) {
      this.errors.push("Email or Phone is required!");
    }
  }

  cleanUp() {
    if (!this.body) this.body = {};

    for (const key in this.body) {
      if (typeof this.body[key] !== "string") {
        this.body[key] = "";
      }
    }

    this.body = {
      name: this.body.name || "",
      surname: this.body.surname || "",
      email: this.body.email || "",
      phone: this.body.phone || "",
    };
  }
}

Contact.prototype.edit = async function (id) {
  if (typeof id !== "string") return;
  this.validate();
  if (this.errors.length > 0) return;
  this.contact = await ContactModel.findByIdAndUpdate(id, this.body, {
    new: true,
  });
};

module.exports = Contact;
