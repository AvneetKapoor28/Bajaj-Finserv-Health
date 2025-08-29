import Joi from "joi";

export const postSchema = Joi.object({
  data: Joi.array()
    .items(Joi.alternatives().try(Joi.string(), Joi.number()))
    .required()
}).required();
