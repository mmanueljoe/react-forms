import { FormRow } from "./components/FormRow";
import { useState } from "react";

function App() {
  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: "",
    keepLoggedIn: false,
    serverLocation: "",
  });

  const [errors, setErrors] = useState({
    username: "",
    email: "",
    password: "",
    keepLoggedIn: "",
    serverLocation:"",
  });

  const handleError = (field, message) => {
    setErrors((prevErrors) => ({
      ...prevErrors,
      [field]: message,
    }));
  };

  const handleUserDetailsChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "username" && value.length > 0) {
      const checkName = /^[a-zA-Z]{3,16}$/.test(value);

      if (!checkName) {
        handleError(
          "username",
          "Username must be 3-16 characters and contain only letters.",
        );
      } else {
        handleError("username", "");
      }
    }

    if (name === "email") {
      const checkMail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
        value,
      );

      if (!checkMail) {
        handleError("email", "Enter a valid email eg:illona@gmail.com");
      }
    } else {
      handleError("email", "")
    }

    if (name === "password") {
      const checkPassword = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(
        value,
      );
      if (!checkPassword) {
        handleError(
          "password",
          "Minimum eight characters, at least one letter and one number",
        );
      }
    }
    
    // ^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$ - Email validation regex

    //^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/ - Minimum eight characters, at least one letter and one number

    setUserDetails((prevDetails) => ({
      ...prevDetails,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // const handleFormAction = () => {
  //   // form submission logic here
  // };

  const handleFormSubmit = (e) => {
    // form submission logic here
    e.preventDefault();

    if (!userDetails.keepLoggedIn) {
      handleError("keepLoggedIn", "Please check this box to continue");
    } else {
      handleError("keepLoggedIn", "");
    }

    if (!userDetails.serverLocation) {
      handleError("serverLocation", "Please select a ServerLocation");
    } else {
      handleError("serverLocation", "");
    }
  };

  return (
    <main className="w-full flex items-center justify-center">
      <div className="max-w-[500px] w-full bg-gray-200 shadow-sm p-4">
        <h1>Welcome to the App</h1>
        <p>This is the main application component.</p>

        <form onSubmit={handleFormSubmit} className="flex flex-col gap-2">
          <FormRow
            label="Username"
            id="username"
            error={errors.username}
            type={"text"}
            name="username"
            value={userDetails.username}
            onChange={handleUserDetailsChange}
          />

          <FormRow
            label="Email"
            id="email"
            error={errors.email}
            type="email"
            name="email"
            value={userDetails.email}
            onChange={handleUserDetailsChange}
          />
          <FormRow
            label="Password"
            type="password"
            name="password"
            id="password"
            error={errors.password}
            value={userDetails.password}
            onChange={handleUserDetailsChange}
          />
          <FormRow
            label="Keep me logged in"
            id="keepLoggedIn"
            type="checkbox"
            name="keepLoggedIn"
            className={"w-max"}
            checked={userDetails.keepLoggedIn}
            onChange={handleUserDetailsChange}
            error={errors.keepLoggedIn}
          />

          <div className="flex">
            <FormRow
              label={"Accra"}
              type={"radio"}
              value={"Accra"}
              name="serverLocation"
              className={"w-max"}
              checked={userDetails.serverLocation === "Accra"}
              onChange={handleUserDetailsChange}
              error={errors.serverLocation}
            />
            <FormRow
              label={"Takoradi"}
              type={"radio"}
              value={"Takoradi"}
              name="serverLocation"
              className={"w-max"}
              checked={userDetails.serverLocation === "Takoradi"}
              onChange={handleUserDetailsChange}
              error={errors.serverLocation}
            />
            <FormRow
              label={"Kumasi"}
              type={"radio"}
              value={"Kumasi"}
              name="serverLocation"
              className={"w-max"}
              checked={userDetails.serverLocation === "Kumasi"}
              onChange={handleUserDetailsChange}
              error={errors.serverLocation}
            />
          </div>

          <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded-md"
          >
            Submit
          </button>
        </form>
      </div>
      <div className="bg-blue-200 h-130 p-4">
        <h2>User Details:</h2>
        <pre>{JSON.stringify(userDetails, null, 2)}</pre>
      </div>
    </main>
  );
}

export default App;
