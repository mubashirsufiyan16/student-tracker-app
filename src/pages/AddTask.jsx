import { useState } from "react";
import { useTasks } from "../context/TaskContext";
import { useNavigate } from "react-router-dom";

function AddTask() {
  const navigate = useNavigate();
  const { dispatch } = useTasks();

  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    dispatch({
      type: "ADD_TASK",
      payload: {
        id: Date.now(),
        ...formData,
        completed: false,
      },
    });

    navigate("/tasks");
  }

  return (
    <div>
      <h1>Add New Task</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={formData.title}
          onChange={handleChange}
        />
        {errors.title && <p>{errors.title}</p>}

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleChange}
        />
        {errors.subject && <p>{errors.subject}</p>}

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />
        {errors.description && <p>{errors.description}</p>}

        <button type="submit">Add Task</button>
      </form>
    </div>
  );
}

export default AddTask;
