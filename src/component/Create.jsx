import React,{useRef,useEffect} from "react";
import { useDispatch } from "react-redux";
import { createUsers } from "../feature/userSlice";
import { useFormik } from "formik";
import * as Yup from "yup";

function Create() {
  const dispatch = useDispatch();
 const nameRef = useRef(null); 
 useEffect(() => {
    nameRef.current.focus();
  }, []);
  const validationSchema = Yup.object({
    name: Yup.string()
      .min(2, "Name must be at least 2 characters")
      .required("Name is required"),
    age: Yup.number()
      .min(1, "Age must be greater than 0")
      .max(120, "Age must be realistic")
      .required("Age is required"),
    gender: Yup.string().required("Gender is required"),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      age: "",
      gender: "",
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      dispatch(createUsers(values));
      alert(`✅ User Added!\nName: ${values.name}\nAge: ${values.age}\nGender: ${values.gender}`);
      resetForm();
    },
  });

  return (
    <div className="flex justify-center items-center bg-gray-50 min-h-screen w-screen">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96 border border-gray-200">
        <h2 className="text-center text-2xl font-semibold mb-6 text-gray-800">
          User Information Form
        </h2>

        <form onSubmit={formik.handleSubmit}>
          {/* Name */}
          <div className="mb-4">
            <label className="block mb-2 font-bold text-gray-700">Name:</label>
            <input
              type="text"
              name="name"
              ref={nameRef} 
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="text-black w-full px-3 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-400"
            />
            {formik.touched.name && formik.errors.name && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.name}</p>
            )}
          </div>

          {/* Age */}
          <div className="mb-4">
            <label className="block mb-2 font-bold text-gray-700">Age:</label>
            <input
              type="number"
              name="age"
              value={formik.values.age}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="text-black w-full px-3 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-400"
            />
            {formik.touched.age && formik.errors.age && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.age}</p>
            )}
          </div>

          {/* Gender */}
          <div className="mb-6">
            <label className="block mb-2 font-bold text-gray-700">Gender:</label>
            <div className="flex gap-6">
              <label className="text-gray-800 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={formik.values.gender === "Male"}
                  onChange={formik.handleChange}
                />
                Male
              </label>
              <label className="text-gray-800 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={formik.values.gender === "Female"}
                  onChange={formik.handleChange}
                />
                Female
              </label>
            </div>
            {formik.touched.gender && formik.errors.gender && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.gender}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-md cursor-pointer text-base transition-colors duration-200"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Create;
