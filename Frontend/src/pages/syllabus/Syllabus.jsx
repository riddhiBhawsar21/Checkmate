import { useState, useEffect } from "react";
import "../../styles/global.css";
import DashboardLayout from "../../components/DashboardLayout";
import SyllabusForm from "./SyllabusForm";
import {
  uploadSyllabus,
  fetchSyllabus,
  deleteSyllabus,
  updateSyllabus,
} from "../../api/syllabusApi";
import { 
  Plus, 
  Pencil, 
  Trash2, 
  ExternalLink 
} from "lucide-react";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";

export default function Syllabus() {
  const [data, setData] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    loadSyllabus();
  }, []);

  const loadSyllabus = async () => {
    try {
      const res = await fetchSyllabus();
      setData(res.data || res);
    } catch (err) {
      console.log(err);
    }
  };

  const handleAdd = async (formData, id) => {
    try {
      const token = localStorage.getItem("token");

      const data = new FormData();
      data.append("class", formData.className);
      data.append("subject", formData.subject);
      if (formData.file) {
        data.append("file", formData.file);
      }

      if (id) {
        await updateSyllabus(id, data, token);
        alert("Syllabus updated successfully");
      } else {
        await uploadSyllabus(data, token);
        alert("Uploaded successfully");
      }

      loadSyllabus();
      setShowForm(false);
      setEditData(null);
    } catch (err) {
      console.log(err);
      alert("Action failed");
    }
  };

  const openEdit = (item) => {
    setEditData(item);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this syllabus?")) {
      try {
        const token = localStorage.getItem("token");
        await deleteSyllabus(id, token);
        alert("Syllabus deleted successfully");
        loadSyllabus();
      } catch (err) {
        console.log(err);
        alert("Failed to delete syllabus");
      }
    }
  };

  return (
    <DashboardLayout>
      <div className="page-container">
        <style>{`
          /* Table width and layout fixes - mobile first approach */
          .table-wrapper {
            overflow-x: auto;
            overflow-y: auto;
            max-height: 70vh;
            min-width: 100%;
            position: relative;
            -webkit-overflow-scrolling: touch;
          }
          
          .table {
            min-width: 600px;
            width: 100%;
            table-layout: fixed;
            position: relative;
            border-collapse: collapse;
          }
          
          /* Override global styles for proper mobile display */
          @media (max-width: 480px) {
            .table-wrapper {
              padding: 0 !important;
              margin: 0 !important;
              width: 100vw !important;
              max-width: 100vw !important;
              position: relative !important;
              left: 0 !important;
              transform: none !important;
              border-radius: 0 !important;
            }
            
            .table {
              min-width: 100vw !important;
              width: 100vw !important;
              font-size: 9px !important;
              table-layout: auto !important;
            }
            
            /* Show all columns on mobile - override global hiding rules */
            .table th,
            .table td {
              display: table-cell !important;
            }
            
            /* Adjust column widths for mobile to fit all data */
            .table th:nth-child(1), .table td:nth-child(1) { width: 20% !important; min-width: 80px !important; }
            .table th:nth-child(2), .table td:nth-child(2) { width: 25% !important; min-width: 100px !important; }
            .table th:nth-child(3), .table td:nth-child(3) { width: 35% !important; min-width: 120px !important; }
            .table th:nth-child(4), .table td:nth-child(4) { width: 10% !important; min-width: 60px !important; }
            .table th:nth-child(5), .table td:nth-child(5) { width: 10% !important; min-width: 60px !important; }
          }
          
          .table th {
            padding: 12px 8px;
            font-size: 12px;
            white-space: nowrap;
            text-align: left;
            background: rgba(255, 255, 255, 0.04);
            border-bottom: 2px solid var(--glass-border);
          }
          
          .table td {
            padding: 10px 8px;
            font-size: 13px;
            vertical-align: middle;
            border-bottom: 1px solid var(--glass-border);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          
          /* Column width assignments - matching question paper style */
          .table th:nth-child(1), .table td:nth-child(1) { /* Academic Class */
            width: 120px;
            min-width: 100px;
          }
          
          .table th:nth-child(2), .table td:nth-child(2) { /* Subject Name */
            width: 120px;
            min-width: 100px;
          }
          
          .table th:nth-child(3), .table td:nth-child(3) { /* Document */
            width: 120px;
            min-width: 100px;
          }
          
          .table th:nth-child(4), .table td:nth-child(4) { /* Upload Date */
            width: 100px;
            min-width: 80px;
          }
          
          .table th:nth-child(5), .table td:nth-child(5) { /* Actions */
            width: 100px;
            min-width: 80px;
            text-align: left;
            padding-left: 6px;
            position: relative;
            z-index: 1;
          }
          
          .pdf-link {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            color: #818cf8;
            text-decoration: none;
            font-weight: 500;
            font-size: 11px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 100%;
          }
          
          .pdf-link:hover {
            text-decoration: underline;
            color: #6366f1;
          }
          
          .action-btns {
            display: flex;
            gap: 6px;
            justify-content: flex-start;
            align-items: center;
            position: relative;
            z-index: 2;
          }
          
          .action-btns button {
            position: relative;
            z-index: 2;
          }
          
          .empty-state {
            text-align: center;
            padding: 40px;
            color: var(--text-dim);
          }
          
          .empty-content p {
            margin: 0;
            font-weight: 600;
            font-size: 16px;
          }
          
          .empty-content span {
            display: block;
            margin-top: 8px;
            font-size: 14px;
            opacity: 0.7;
          }
          
          .empty-state {
            text-align: center;
            padding: 40px;
            color: var(--text-dim);
          }
          
          .empty-content p {
            margin: 0;
            font-weight: 600;
            font-size: 16px;
          }
          
          .empty-content span {
            display: block;
            margin-top: 8px;
            font-size: 14px;
            opacity: 0.7;
          }
          
          /* Responsive Design - mobile first approach */
          @media (max-width: 480px) {
            .table {
              min-width: 100vw;
              width: 100vw;
              font-size: 9px;
              table-layout: auto;
            }
            
            .table th, .table td {
              padding: 4px 2px;
              font-size: 8px;
            }
            
            .pdf-link {
              font-size: 7px;
              gap: 1px;
            }
            
            .action-btns {
              gap: 2px;
            }
            
            .empty-state {
              padding: 15px;
            }
            
            .empty-content p {
              font-size: 12px;
            }
            
            .empty-content span {
              font-size: 10px;
            }
          }
          
          @media (max-width: 640px) {
            .table {
              min-width: 480px;
              font-size: 10px;
            }
            
            .table th, .table td {
              padding: 5px 2px;
              font-size: 9px;
            }
            
            .pdf-link {
              font-size: 8px;
              gap: 1px;
            }
            
            .action-btns {
              gap: 2px;
            }
            
            .empty-state {
              padding: 20px;
            }
            
            .empty-content p {
              font-size: 13px;
            }
            
            .empty-content span {
              font-size: 11px;
            }
          }
          
          @media (max-width: 768px) {
            .table {
              min-width: 550px;
              font-size: 11px;
            }
            
            .table th, .table td {
              padding: 6px 3px;
              font-size: 10px;
            }
            
            .pdf-link {
              font-size: 9px;
              gap: 2px;
            }
            
            .action-btns {
              gap: 3px;
            }
            
            .empty-state {
              padding: 30px;
            }
            
            .empty-content p {
              font-size: 14px;
            }
            
            .empty-content span {
              font-size: 12px;
            }
          }
          
          @media (max-width: 1024px) {
            .table {
              min-width: 650px;
            }
            
            .table th, .table td {
              padding: 8px 4px;
              font-size: 11px;
            }
            
            .pdf-link {
              font-size: 10px;
              gap: 3px;
            }
            
            .action-btns {
              gap: 4px;
            }
          }
          
          @media (max-width: 1200px) {
            .table {
              min-width: 700px;
            }
            
            .table th, .table td {
              padding: 10px 6px;
              font-size: 12px;
            }
            
            .pdf-link {
              font-size: 11px;
              gap: 4px;
            }
            
            .action-btns {
              gap: 5px;
            }
          }
        `}</style>
        {/* HEADER */}
        <div className="page-header">
          <div className="header-title">
            <h2>Curriculum Repository</h2>
            <p className="subtitle">Manage and access school syllabi across all departments.</p>
          </div>
          <Button onClick={() => setShowForm(true)}>
            <Plus size={18} /> Add New Syllabus
          </Button>
        </div>

        {/* FORM MODAL */}
        {showForm && (
          <SyllabusForm
            onSubmit={handleAdd}
            onClose={() => {
              setShowForm(false);
              setEditData(null);
            }}
            editData={editData}
          />
        )}

        {/* TABLE WRAPPER */}
        <Table 
          headers={["Academic Class", "Subject Name", "Document", "Upload Date", "Actions"]}
        >
          {data.length > 0 ? (
            data.map((item, index) => (
              <tr key={index}>
                <td className="font-bold">{item.class?.name || "N/A"}</td>
                <td>{item.subject}</td>

                <td>
                  <a
                    href={`http://localhost:5000${item.pdfUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="pdf-link"
                  >
                    <ExternalLink size={14} /> View PDF
                  </a>
                </td>

                <td className="text-dim">
                  {new Date(item.createdAt).toLocaleDateString("en-US", {
                     month: 'short',
                     day: 'numeric',
                     year: 'numeric'
                  })}
                </td>

                <td>
                  <div className="action-btns">
                    <Button
                      variant="icon"
                      className="edit"
                      onClick={() => openEdit(item)}
                      title="Edit"
                    >
                      <Pencil size={14} />
                    </Button>

                    <Button
                      variant="danger"
                      onClick={() => handleDelete(item._id)}
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="empty-state">
                <div className="empty-content">
                   <p>No curriculum documents found.</p>
                   <span>Upload a syllabus to get started.</span>
                </div>
              </td>
            </tr>
          )}
        </Table>
      </div>
    </DashboardLayout>
  );
}