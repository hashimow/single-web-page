import { useState } from "react";

export default function AddProjectForm({ addProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [techStack, setTechStack] = useState("");
  const [link, setLink] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const techArray = techStack.split(",").map(t => t.trim());
    addProject({ title, description, image, techStack: techArray, link });
    setTitle(""); setDescription(""); setImage(""); setTechStack(""); setLink("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Project Title" required/>
      <textarea value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Description" required/>
      <input value={image} onChange={(e)=>setImage(e.target.value)} placeholder="Image URL"/>
      <input value={techStack} onChange={(e)=>setTechStack(e.target.value)} placeholder="Tech Stack (comma separated)"/>
      <input value={link} onChange={(e)=>setLink(e.target.value)} placeholder="Project Link"/>
      <button type="submit">Add Project</button>
    </form>
  );
}
