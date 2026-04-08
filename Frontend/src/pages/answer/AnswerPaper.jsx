import React, { useState, useEffect } from "react";
import "../../styles/global.css";
import UploadAnswerPaperModal from "./UploadAnswerPaperModal";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  Plus, 
  FileText, 
  Trash2, 
  Pencil, 
  Calendar, 
  Award,
  Clock,
  User
} from "lucide-react";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import {
  uploadAnswerPaper,
  fetchAnswerPapers,
  deleteAnswerPaper,
  updateAnswerPaper,
} from "../../api/answerPaperApi";

export default function AnswerPaper() {
  const [papers, setPapers] = useState([]);
  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPapers();
  }, []);

  const loadPapers = async () => {
    try {
      setLoading(true);
      const res = await fetchAnswerPapers();
      // Handle both response structures: { data: [...] } or { data: [...], pagination: {...} }
      setPapers(res.data || res.data || res);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (formData, id) => {
    try {
      const token = localStorage.getItem("token");
      
      const data = new FormData();
      data.append("studentName", formData.studentName);
      data.append("studentId", formData.studentId);
      data.append("class", formData.className);
      data.append("subject", formData.subject);
      data.append("examType", formData.examType);
      data.append("year", Number(formData.year));
      data.append("totalMarks", Number(formData.marks) || 0);
      data.append("duration", formData.duration);
      
            if (formData.file) {
        data.append("file", formData.file);
      }

      if (id) {
        await updateAnswerPaper(id, data, token);
        alert("Answer paper updated successfully");
      } else {
        await uploadAnswerPaper(data, token);
        alert("Answer paper uploaded successfully");
      }
      
      loadPapers();
      setOpen(false);
      setEditData(null);
    } catch (err) {
      console.error("Error saving answer paper:", err);
      alert(err.response?.data?.message || "Failed to save answer paper");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this answer paper?")) {
      try {
        const token = localStorage.getItem("token");
        await deleteAnswerPaper(id, token);
        alert("Answer paper deleted successfully");
        loadPapers();
      } catch (err) {
        console.error("Error deleting answer paper:", err);
        alert("Failed to delete answer paper");
      }
    }
  };

  const openEdit = (paper) => {
    setEditData(paper);
    setOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="page-container">
        <style>{`
          /* Responsive Design for Answer Paper Page */
          @media (max-width: 768px) {
            .page-container .page-header {
              flex-direction: column;
              align-items: flex-start;
              gap: 16px;
            }
            .page-container .add-btn {
              width: 100%;
              justify-content: center;
            }
            .page-container .table-wrapper {
              overflow-x: auto;
            }
            .page-container .table {
              min-width: 800px;
            }
          }
          
          @media (max-width: 480px) {
            .page-container .table th {
              font-size: 8px;
              padding: 6px 2px;
              letter-spacing: 0;
            }
            .page-container .table td {
              font-size: 9px;
              padding: 4px 2px;
            }
            .action-btns {
              flex-direction: column;
              gap: 2px;
            }
            .pdf-link {
              font-size: 9px;
              max-width: 60px;
              padding: 1px 2px;
            }
            .badge-glass {
              font-size: 8px;
              padding: 1px 4px;
            }
            .student-cell {
              white-space: nowrap;
            }
            .file-cell {
              white-space: nowrap;
            }
          }
        `}</style>
        {/* HEADER - Styled like Question Paper Page */}
        <div className="page-header">
          <div className="header-title">
            <h2>Answer Paper Repository</h2>
            <p className="subtitle">Manage and access student answer papers across all categories.</p>
          </div>
          <button className="add-btn" onClick={() => setOpen(true)}>
            <Plus size={18} /> Upload New Paper
          </button>
        </div>

        {/* TABLE WRAPPER - Consistent Glass Style */}
        <Table
          headers={[
            "Student Name",
            "Student ID", 
            "Academic Class",
            "Subject Name",
            "Exam Category",
            "Academic Year",
            "Total Marks",
            "Duration",
            "Document",
            "Actions"
          ]}
        >
          {papers.length > 0 ? (
                papers.map((p) => (
                  <tr key={p._id}>
                    <td className="student-cell">
                      <div className="flex-center">
                        <User size={13} style={{marginRight: '6px', color: 'var(--accent-primary)'}}/> 
                        {p.studentName}
                      </div>
                    </td>
                    <td className="student-cell" style={{ fontFamily: 'monospace', fontSize: '12px' }}>
                      {p.studentId}
                    </td>
                    <td className="font-bold">{p.class?.name || p.class}</td>
                    <td>{p.subject}</td>
                    <td><span className="badge-glass">{p.examType}</span></td>
                    <td><div className="flex-center"><Calendar size={13} style={{marginRight: '6px', color: 'var(--accent-secondary)'}}/> {p.year}</div></td>
                    <td className="marks-cell"><div className="flex-center"><Award size={13} style={{marginRight: '6px', color: '#fbbf24'}}/> {p.totalMarks}</div></td>
                    <td><div className="flex-center"><Clock size={13} style={{marginRight: '6px', color: 'var(--text-dim)'}}/> {p.duration} hours</div></td>
                    <td className="file-cell">
                      {p.pdfUrl ? (
                        <a
                          href={`http://localhost:5000${p.pdfUrl}`}
                          target="_blank"
                          rel="noreferrer"
                          className="pdf-link"
                          download={p.fileName || "answer-paper.pdf"}
                        >
                          <FileText size={14} /> View PDF
                        </a>
                      ) : (
                        <span style={{ color: "var(--text-dim)", fontSize: "12px" }}>No file</span>
                      )}
                    </td>
                    <td>
                      <div className="action-btns">
                        <Button variant="icon" className="view" onClick={() => openEdit(p)} title="Edit">
                          <Pencil size={14} />
                        </Button>
                        <Button variant="danger" onClick={() => handleDelete(p._id)} title="Delete">
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10" className="empty-state">
                    <div className="empty-content">
                       <p>No answer papers found.</p>
                       <span>Upload a paper to start the review process.</span>
                    </div>
                  </td>
                </tr>
              )}
          </Table>

        {/* MODAL */}
        {open && (
          <UploadAnswerPaperModal
            open={open}
            onClose={() => {
              setOpen(false);
              setEditData(null);
            }}
            onSave={handleSave}
            editData={editData}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
