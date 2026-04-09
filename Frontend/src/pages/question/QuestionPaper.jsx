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

  // Helper function to get user-friendly exam type label
  const getExamTypeLabel = (examType) => {
    const examTypeMap = {
      "unit-test": "Unit Test",
      "half-yearly": "Half Yearly", 
      "annual": "Annual",
      "midterm": "Mid Term",
      "final": "Final Exam",
      "preboard": "Pre Board",
      "other": "Other"
    };
    return examTypeMap[examType] || examType;
  };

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
      data.append("examType", formData.examType);
      data.append("year", formData.year);
      data.append("totalMarks", formData.marks);
      data.append("duration", formData.duration);
      if (formData.file) {
        data.append("file", formData.file);
      }

      console.log("Uploading with data:", {
        class: formData.className,
        subject: formData.subject,
        examType: formData.examType,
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
            .table th:nth-child(1), .table td:nth-child(1) { width: 15% !important; min-width: 80px !important; }
            .table th:nth-child(2), .table td:nth-child(2) { width: 15% !important; min-width: 80px !important; }
            .table th:nth-child(3), .table td:nth-child(3) { width: 12% !important; min-width: 70px !important; }
            .table th:nth-child(4), .table td:nth-child(4) { width: 10% !important; min-width: 60px !important; }
            .table th:nth-child(5), .table td:nth-child(5) { width: 10% !important; min-width: 60px !important; }
            .table th:nth-child(6), .table td:nth-child(6) { width: 10% !important; min-width: 60px !important; }
            .table th:nth-child(7), .table td:nth-child(7) { width: 18% !important; min-width: 100px !important; }
            .table th:nth-child(8), .table td:nth-child(8) { width: 10% !important; min-width: 60px !important; }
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
          
          /* Column width assignments - matching answer page style */
          .table th:nth-child(1), .table td:nth-child(1) { /* Academic Class */
            width: 120px;
            min-width: 100px;
          }
          
          .table th:nth-child(2), .table td:nth-child(2) { /* Subject Name */
            width: 120px;
            min-width: 100px;
          }
          
          .table th:nth-child(3), .table td:nth-child(3) { /* Exam Category */
            width: 100px;
            min-width: 80px;
          }
          
          .table th:nth-child(4), .table td:nth-child(4) { /* Academic Year */
            width: 80px;
            min-width: 70px;
          }
          
          .table th:nth-child(5), .table td:nth-child(5) { /* Total Marks */
            width: 80px;
            min-width: 70px;
            text-align: center;
          }
          
          .table th:nth-child(6), .table td:nth-child(6) { /* Duration */
            width: 80px;
            min-width: 70px;
          }
          
          .table th:nth-child(7), .table td:nth-child(7) { /* Document */
            width: 120px;
            min-width: 100px;
          }
          
          .table th:nth-child(8), .table td:nth-child(8) { /* Actions */
            width: 100px;
            min-width: 80px;
            text-align: left;
            padding-left: 6px;
            position: relative;
            z-index: 1;
          }
          
          .badge-glass {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--glass-border);
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 11px;
            color: var(--text-main);
            display: inline-block;
            white-space: nowrap;
          }
          
          .flex-center {
            display: flex;
            align-items: center;
            gap: 4px;
          }
          
          .student-cell {
            font-weight: 500;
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
            
            .badge-glass {
              padding: 1px 3px;
              font-size: 7px;
            }
            
            .pdf-link {
              font-size: 7px;
              gap: 1px;
            }
            
            .flex-center {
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
            
            .badge-glass {
              padding: 2px 3px;
              font-size: 8px;
            }
            
            .pdf-link {
              font-size: 8px;
              gap: 1px;
            }
            
            .flex-center {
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
            
            .badge-glass {
              padding: 2px 4px;
              font-size: 9px;
            }
            
            .pdf-link {
              font-size: 9px;
              gap: 2px;
            }
            
            .flex-center {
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
            
            .badge-glass {
              padding: 3px 6px;
              font-size: 10px;
            }
            
            .pdf-link {
              font-size: 10px;
              gap: 3px;
            }
            
            .flex-center {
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
            
            .badge-glass {
              padding: 4px 8px;
              font-size: 11px;
            }
            
            .pdf-link {
              font-size: 11px;
              gap: 4px;
            }
            
            .flex-center {
              gap: 4px;
            }
            
            .action-btns {
              gap: 5px;
            }
          }
        `}</style>
        {/* HEADER - Styled like Syllabus Page */}
        <div className="page-header">
          <div className="header-title">
            <h2>Question Paper Repository</h2>
            <p className="subtitle">Manage and access examination papers across all categories.</p>
          </div>
          <Button onClick={() => setOpen(true)}>
            <Plus size={18} /> Upload New Paper
          </Button>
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
                    <td><span className="badge-glass">{getExamTypeLabel(p.examType)}</span></td>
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
                        <Button
                          variant="icon"
                          className="edit"
                          onClick={() => openEdit(p)}
                          title="Edit"
                        >
                          <Pencil size={14} />
                        </Button>
                        <Button
                          variant="danger"
                          onClick={() => handleDelete(p._id)}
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