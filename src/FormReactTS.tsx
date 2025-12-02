import React, { useState } from 'react'
import type { SignUpFormState } from './App';

function FormReactTS() {

const [formData, setFormData] = useState<SignUpFormState> ({
    firstname: '',
    lastname: '',
    email: '',
    password: ''
  })

  const [messageError, setMessageError] = useState<string>("")
  
  // Maneja cambios de todos los inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

   // Valida los campos antes de enviar
  const validate = (data: SignUpFormState) => {
    if (!data.firstname.trim()) return "Firstname cannot be empty";
    if (!data.lastname.trim()) return "Lastname cannot be empty";
    if (!data.email.trim()) return "Email is required";
    if (!data.password.trim()) return "Password is required";
    if (data.password.length < 6) return "Password must be at least 6 characters";

    return null;
  };


  const handleSubmit =  (e: React.FormEvent<HTMLFormElement>) => {

    e.preventDefault();
    const error = validate(formData);
    if (error) {
      setMessageError(error);
      return;
    }

    setMessageError("");

    console.log("Form submitted:", formData);

  }

  // function handleSubmit(values: { name: string; age: number; email: string }, formikHelpers: FormikHelpers<{ name: string; age: number; email: string }>): void | Promise<any> {
  //   // throw new Error('Function not implemented.')
  //   console.log({values})
  // }

  return (
    <>
      <h1>Form with react & ts</h1>

      <form onSubmit={handleSubmit} autoComplete="off">
        {messageError && <p style={{ color: "red" }}>Error: {messageError}</p>}

        <div>
          <label htmlFor="firstname">First Name:</label>
          <input
            type="text"
            name="firstname"
            id="firstname"
            value={formData.firstname}
            onChange={handleChange}
            maxLength={20}
          />
        </div>

        <div>
          <label htmlFor="lastname">Last Name:</label>
          <input
            type="text"
            name="lastname"
            id="lastname"
            value={formData.lastname}
            onChange={handleChange}
            maxLength={20}
          />
        </div>

        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            maxLength={40}
          />
        </div>

        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            name="password"
            id="password"
            value={formData.password}
            onChange={handleChange}
            maxLength={15}
          />
        </div>

        <button type="submit">Sign Up</button>
      </form>
    </>
  )
}

export default FormReactTS