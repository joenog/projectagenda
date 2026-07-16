const Contact = require("../models/ContatModel");

exports.index = (req, res) => {
  res.render("contact", {
    contact: {
      name: "",
      surname: "",
      email: "",
      phone: ""
    }
  });
  return;
};

exports.register = async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.register();

    if (contact.errors.length > 0) {
      req.flash("errors", contact.errors);
      req.session.save(() => res.redirect("/contact/index"));
      return;
    }

    req.flash("success", "Contact added!");
    req.session.save(() => res.redirect(`/contact/index/${contact.contact.id}`));
    return;
  } catch (err) {
    console.log(err);
    return res.render("404");
  }
};

exports.editContact = async function(req, res) {
  if (!req.params.id) return res.render("404");

  const contact = await Contact.searchById(req.params.id);
  if (!contact) return res.render("404");

  res.render("contact", {
    contact
  });
};

exports.edit = async function(req, res) {
  try {
    if (!req.params.id) return res.render("404");

    const contactData = new Contact(req.body);
    await contactData.edit(req.params.id);

    if (contactData.errors.length > 0) {
      req.flash("errors", contactData.errors);
      req.session.save(() => res.redirect("/contact/index"));
      return;
    }

    req.flash("success", "Contact updated!");
    req.session.save(() => res.redirect(`/contact/index/${contactData.contact.id}`));
    return;
  } catch (err) {
    console.log(err);
    return res.render("404");
  }
};