import Joi from "joi";
export const schema = Joi.object({
  firstName: Joi.string().required().max(30).label("firstname").trim(),
  lastName: Joi.string().required().max(30).label("lastname").trim(),
  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required()
    .trim(),
  password: Joi.string().min(8).required().trim().messages({
    "string.min": "Password must be at least 8 characters",
  }),
  terms: Joi.boolean().valid(true).required().messages({
    "any.only": "You must accept the terms",
    "any.required": "You must accept the terms",
  }),
});
