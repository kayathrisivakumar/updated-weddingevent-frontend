import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Button, Container, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();

  // Form validation schema
  const validationSchema = Yup.object({
    name: Yup.string().required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
    password: Yup.string().min(6, "Min 6 characters").required("Required"),
    role: Yup.string().oneOf(["planner", "vendor", "admin"], "Invalid role").required("Required"),
  });

  // Form submission
 const handleSubmit = async (values, { setSubmitting }) => {
  try {
    // POST to /api/users (your backend route for registration)
    const res = await axios.post("https://wedding-event-backend-2.onrender.com/api/users", values, {
      headers: { "Content-Type": "application/json" },
    });

    console.log("Registration response:", res.data); // log full response

    alert(`User registered successfully as ${res.data.role}!`);
    navigate("/login"); // redirect after registration
  } catch (err) {
    // Log backend error details
    console.log("Backend full response:", err.response?.data);

    if (err.response) {
      // Backend returned a response with an error status
      alert(err.response.data.message || "Registration failed due to backend error!");
    } else if (err.request) {
      // Request made but no response
      alert("No response from server. Please check backend.");
    } else {
      // Something else went wrong
      alert(err.message);
    }
  } finally {
    setSubmitting(false);
  }
};



  return (
    <Container
      fluid
      className="d-flex justify-content-center align-items-center"
      style={{ background: "#fff8f9", minHeight: "85vh" }}
    >
      <Card
        className="p-4 shadow-lg border-0"
        style={{ width: "400px", borderRadius: "20px" }}
      >
        <h2
          className="text-center mb-4"
          style={{ fontFamily: "Great Vibes", fontSize: "2.5rem", color: "#b76e79" }}
        >
          Create Account
        </h2>

        <Formik
          initialValues={{ name: "", email: "", password: "", role: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form>
              {/* Name */}
              <div className="mb-3">
                <label className="fw-semibold">Name</label>
                <Field name="name" type="text" className="form-control rounded-pill" />
                <ErrorMessage name="name" component="div" className="text-danger small" />
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="fw-semibold">Email</label>
                <Field name="email" type="email" className="form-control rounded-pill" />
                <ErrorMessage name="email" component="div" className="text-danger small" />
              </div>

              {/* Password */}
              <div className="mb-3">
                <label className="fw-semibold">Password</label>
                <Field name="password" type="password" className="form-control rounded-pill" />
                <ErrorMessage name="password" component="div" className="text-danger small" />
              </div>

              {/* Role */}
              <div className="mb-3">
                <label className="fw-semibold">Role</label>
                <Field as="select" name="role" className="form-select rounded-pill">
                  <option value="">Select Role</option>
                  <option value="planner">Planner</option>
                  <option value="vendor">Vendor</option>
                  <option value="admin">Admin</option>
                </Field>
                <ErrorMessage name="role" component="div" className="text-danger small" />
              </div>

              <Button
                type="submit"
                className="w-100 mt-2 py-2 rounded-pill"
                style={{ background: "#b76e79", border: "none", fontWeight: "600" }}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Registering..." : "Register"}
              </Button>
            </Form>
          )}
        </Formik>
      </Card>
    </Container>
  );
}
