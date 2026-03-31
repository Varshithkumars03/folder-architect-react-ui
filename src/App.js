import React, { useState } from "react";
import "./App.css";

// Folder Data (Simulating retrieval)
const folderData = [
  {
    name: "src",
    type: "folder",
    children: [
      { name: "App.js", type: "file" },
      { name: "index.js", type: "file" },
      {
        name: "components",
        type: "folder",
        children: [
          { name: "Navbar.js", type: "file" },
          { name: "Footer.js", type: "file" }
        ]
      }
    ]
  },
  {
    name: "public",
    type: "folder",
    children: [{ name: "index.html", type: "file" }]
  },
  { name: "package.json", type: "file" }
];

// Recursive Component with Expand/Collapse
const FolderItem = ({ item }) => {
  const [open, setOpen] = useState(true);

  const isFolder = item.type === "folder";

  return (
    <div className="folder-wrapper">
      <div
        className={`item ${item.type}`}
        onClick={() => isFolder && setOpen(!open)}
      >
        <span className="icon">
          {isFolder ? (open ? "📂" : "📁") : "📄"}
        </span>

        <span className="name">{item.name}</span>

        {/* File count */}
        {isFolder && item.children && (
          <span className="count">
            {item.children.length}
          </span>
        )}
      </div>

      {open && item.children && (
        <div className="children">
          {item.children.map((child, index) => (
            <FolderItem key={index} item={child} />
          ))}
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <div className="app-container">
      <h1 className="title">Folder Architect</h1>

      <div className="tree-container">
        {folderData.map((item, index) => (
          <FolderItem key={index} item={item} />
        ))}
      </div>
    </div>
  );
}