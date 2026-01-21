# React Form Validation Project

A React form application using Vite with form validation for username, email, password, and checkbox/radio field validation.

## Checkbox Error Message Fix

### The Problem

The checkbox error validation wasn't working. Here's what was wrong:

#### Issue 1: Wrong Event Target Properties in Form Submission
The `handleFormSubmit` function was incorrectly trying to access properties from the form element:
```jsx
const {name, checked} = e.target;  // ❌ Wrong - form doesn't have these properties
```

The `name` and `checked` properties don't exist on a form element. We need to check the actual form state instead.

#### Issue 2: Missing Error State for Checkbox
The `errors` state object didn't include a `keepLoggedIn` key:
```jsx
const [errors, setErrors] = useState({
  username: "",
  email: "",
  password: "",
  serverLocation:"",
  // ❌ Missing keepLoggedIn
});
```

Without it in the errors state, the error message couldn't be stored or displayed.

#### Issue 3: Missing Error Prop on Checkbox FormRow
The checkbox FormRow component wasn't receiving the `error` prop, so even if an error existed, it wouldn't render:
```jsx
<FormRow
  label="Keep me logged in"
  type="checkbox"
  name="keepLoggedIn"
  // ❌ Missing error={errors.keepLoggedIn}
/>
```

#### Issue 4: Incorrect Validation Logic
The validation was checking `serverLocation` (a radio button field) instead of `keepLoggedIn` (the checkbox), making the validation target the wrong field.

### The Solution

1. **Add `keepLoggedIn` to errors state:**
   ```jsx
   const [errors, setErrors] = useState({
     username: "",
     email: "",
     password: "",
     keepLoggedIn: "",  // ✅ Added
     serverLocation:"",
   });
   ```

2. **Fix `handleFormSubmit` to validate the form state directly:**
   ```jsx
   const handleFormSubmit = (e) => {
     e.preventDefault();
     
     if (!userDetails.keepLoggedIn) {
       handleError("keepLoggedIn", "Please check this box to continue");
     } else {
       handleError("keepLoggedIn", "");
     }
   };
   ```

3. **Add the error prop to the checkbox FormRow:**
   ```jsx
   <FormRow
     label="Keep me logged in"
     type="checkbox"
     name="keepLoggedIn"
     error={errors.keepLoggedIn}  // ✅ Added
     onChange={handleUserDetailsChange}
   />
   ```

4. **Display the error message for radio buttons:**
   The radio buttons also needed the error prop passed to show validation messages.

### Key Takeaway

When validating form inputs, always:
- Store error messages in your error state
- Pass the error prop to form components so they can display the message
- Validate against your actual state data, not event target properties
- Make sure all fields you validate exist in your error state object
