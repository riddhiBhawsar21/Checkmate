import React, { useState, useEffect } from "react";
import "../../styles/global.css";
import UploadPaperModal from "./UploadPaperModal";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  Plus, 
  FileText, 
  Trash2, 
  Pencil, 
  Calendar, 
  Award,
  Clock 
} from "lucide-react";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import {
  uploadQuestionPaper,
  fetchQuestionPapers,
  deleteQuestionPaper,
  updateQuestionPaper,
} from "../../api/questionPaperApi";

export default function QuestionPaper() {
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
      const res = await fetchQuestionPapers();
      setPapers(res.data || res);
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
      data.append("class", formData.className);
      data.append("subject", formData.subject);
      data.append("examType", formData.examType.toLowerCase().replace(" ", "-"));
      data.append("year", formData.year);
      data.append("totalMarks", formData.marks);
      data.append("duration", formData.duration);
      if (formData.file) {
        data.append("file", formData.file);
      }

      console.log("Uploading with data:", {
        class: formData.className,
        subject: formData.subject,
        examType: formData.examType.toLowerCase().replace(" ", "-"),
        year: formData.year,
        totalMarks: formData.marks,
        duration: formData.duration,
        file: formData.file?.name
      });

      if (id) {
        await updateQuestionPaper(id, data, token);
        alert("Question paper updated successfully");
      } else {
        await uploadQuestionPaper(data, token);
        alert("Question paper uploaded successfully");
      }
      
      loadPapers();
      setOpen(false);
      setEditData(null);
    } catch (err) {
      console.error("Upload error:", err);
      alert(`Upload failed: ${err.response?.data?.message || err.message}`);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this paper?")) {
      try {
        const token = localStorage.getItem("token");
        await deleteQuestionPaper(id, token);
        alert("Question paper deleted successfully");
        loadPapers();
      } catch (err) {
        console.log(err);
        alert("Delete failed");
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
          .page-container .table th {
            font-size: 11px;
            padding: 14px 15px;
            letter-spacing: 1px;
          }
          .page-container .table td { 
            font-size: 13px;
            padding: 12px 15px;
          }
          .action-btns { 
            display: flex; 
            gap: 6px; 
            align-items: center; 
            flex-wrap: nowrap;
          }
          .badge-glass {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--glass-border);
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 11px;
            color: var(--text-main);
          }
          .flex-center {
            display: flex;
            align-items: center;
          }
          .pdf-link {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            color: #818cf8;
            text-decoration: none;
            font-weight: 500;
            font-size: 12px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 140px;
          }
          .pdf-link:hover { text-decoration: underline; }
          
          /* Responsive Design */
          @media (max-width: 1024px) {
            .page-container .table th {
              font-size: 10px;
              padding: 10px 8px;
            }
            .page-container .table td {
              font-size: 11px;
              padding: 8px 6px;
            }
            .action-btns {
              flex-direction: column;
              gap: 4px;
              align-items: flex-start;
            }
            .pdf-link {
              font-size: 11px;
              max-width: 100px;
            }
          }
          
          @media (max-width: 768px) {
            .page-container .table {
              font-size: 10px;
            }
            .page-container .table th {
              font-size: 9px;
              padding: 8px 4px;
              letter-spacing: 0.5px;
            }
            .page-container .table td {
              font-size: 10px;
              padding: 6px 4px;
            }
            .action-btns {
              flex-direction: row;
              gap: 3px;
              justify-content: center;
            }
            .pdf-link {
              font-size: 10px;
              max-width: 80px;
              padding: 2px 4px;
            }
            .badge-glass {
              font-size: 9px;
              padding: 2px 6px;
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
            .marks-cell {
              white-space: nowrap;
            }
            .file-cell {
              white-space: nowrap;
            }
          }
        `}</style>
        {/* HEADER - Styled like Syllabus Page */}
        <div className="page-header">
          <div className="header-title">
            <h2>Question Paper Repository</h2>
            <p className="subtitle">Manage and access examination papers across all categories.</p>
          </div>
          <button className="add-btn" onClick={() => setOpen(true)}>
            <Plus size={18} /> Upload New Paper
          </button>
        </div>

        {/* TABLE WRAPPER - Consistent Glass Style */}
        <Table
          headers={[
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
                    <td className="font-bold">{p.class?.name || p.class}</td>
                    <td>{p.subject}</td>
                    <td><span className="badge-glass">{p.examType}</span></td>
                    <td><div className="flex-center"><Calendar size={13} style={{marginRight: '6px', color: 'var(--accent-secondary)'}}/> {p.year}</div></td>
                    <td className="marks-cell"><div className="flex-center"><Award size={13} style={{marginRight: '6px', color: '#fbbf24'}}/> {p.totalMarks}</div></td>
                    <td><div className="flex-center"><Clock size={13} style={{marginRight: '6px', color: 'var(--text-dim)'}}/> {p.duration}</div></td>
                    <td className="file-cell">
                      <a
                        href={`http://localhost:5000${p.pdfUrl}`}
                        target="_blank"
                        rel="noreferrer"
                        className="pdf-link"
                      >
                        <FileText size={14} /> View PDF
                      </a>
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
                  <td colSpan="8" className="empty-state">
                    <div className="empty-content">
                       <p>No question papers found.</p>
                       <span>Upload a paper to start the review process.</span>
                    </div>
                  </td>
                </tr>
              )}
          </Table>

        {open && (
          <UploadPaperModal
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