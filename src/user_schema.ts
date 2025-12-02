import * as yup from "yup";

// export const userSchema = object({
//   name: string().required(),
//   age: number().required().positive().integer(),
//   email: string().email(),
//   website: string().url().nullable(),
//   createdOn: date().default(() => new Date()),
// });

// parse and assert validity
// let user = await userSchema.validate(await fetchUser());

// export type User = InferType<typeof userSchema>;
/* {
  name: string;
  age: number;
  email?: string | undefined
  website?: string | null | undefined
  createdOn: Date
}*/

const passwordRules = /^()()().{5,}$/;

export const basicSchema =  yup.object().shape({
  email: yup.string().email("please enter a valid email").required("Required"),
  age: yup.number().positive().integer().required("Required"),
  password: yup
  .string()
  .min(5)
  .matches(passwordRules, {message: "Please create a strong password"})
  .required("Required"),
  confirmPassword: yup
  .string()
  .oneOf([yup.ref('password'), undefined], "passwords must match" )
  .required("Required")
});