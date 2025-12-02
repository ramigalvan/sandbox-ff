import { useState,  } from 'react';
import './App.css'
import FormReactTS from './FormReactTS';
import { Button } from '@mui/material';

export interface SignUpFormState {
  firstname: string;
  lastname: string;
  email: string;
  password: string
}

// Tipamos todas las vistas permitidas
type FormView = "basic" | "formik" | "formikYup";

function App() {
  const [viewForm, setViewForm] = useState<FormView>("basic")


// handler generico para cambiar la vista
  const handleChangeView = (view: FormView) => {
    setViewForm(view);
  };

  return (
    <>
       <h1>Formulario Selector</h1>
       <h2>form changed in dev branch</h2>

      <ul
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 10,
          listStyle: "none",
          padding: 0,
          border: "1px solid red",
          cursor: "pointer"
        }}
      >
        <li onClick={() => handleChangeView("basic")}>basic form</li>
        <li onClick={() => handleChangeView("formik")}>formik form</li>
        <li onClick={() => handleChangeView("formikYup")}>formik + yup form</li>
      </ul>

      {/* Render condicional */}
      {viewForm === "basic" && <FormReactTS />}
      {viewForm === "formik" && <Button>Formik Form</Button>}
      {viewForm === "formikYup" && <Button>Formik + Yup Form</Button>}
    </>
  )
}

export default App
