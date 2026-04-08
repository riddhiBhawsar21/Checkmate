import React, { useState, useEffect } from "react";
import "../../styles/global.css";
import {
  Upload,
  CheckCircle,
  Search
} from "lucide-react";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Button from "../../components/ui/Button";
import { fetchClasses } from "../../api/classApi";


export default function UploadPaper({ onClose, onSave, editData }) {
  const [form, setForm] = useState({
    className: "",
    subject: "",
    examType: "",
    year: new Date().getFullYear().toString(),
    marks: "",
    duration: "",
    file: null,
  });
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    if (editData) {
      setForm({
        className: editData.class?._id || editData.class || "",
        subject: editData.subject || "",
        examType: editData.examType?.replace("-", " ") || "",
        year: editData.year?.toString() || new Date().getFullYear().toString(),
        marks: editData.totalMarks?.toString() || "",
        duration: editData.duration || "",
        file: null,
      });
    }
  }, [editData]);

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    try {
      const res = await fetchClasses();
      setClasses(res.data || res);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (form.className) {
      const selectedClass = classes.find((c) => c._id === form.className || c._id?.toString() === form.className);
      if (selectedClass && selectedClass.subjects) {
        setSubjects(selectedClass.subjects);
      } else {
        setSubjects([]);
      }
    } else {
      setSubjects([]);
    }
  }, [form.className, classes]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
      ...(name === "className" ? { subject: "" } : {}),
    });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, file: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form, editData?._id);
    onClose();
  };

  return (
    <Modal
      onClose={onClose}
      className="paper-modal-box"
    >
      <style>{`
        /* Responsive Upload Modal */
        @media (max-width: 768px) {
          .paper-modal-box {
            margin: 16px;
            max-width: calc(100% - 32px);
            border-radius: 16px;
          }
          
          .paper-custom-header {
            padding: 16px;
            text-align: center;
          }
          
          .paper-custom-header h2 {
            font-size: 18px;
            margin-bottom: 8px;
          }
          
          .paper-custom-header p {
            font-size: 14px;
            margin-bottom: 0;
          }
          
          .icon-badge {
            width: 48px;
            height: 48px;
            margin-bottom: 12px;
          }
          
          .form-glass {
            padding: 16px;
          }
          
          .form-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }
          
          .form-buttons {
            flex-direction: column;
            gap: 12px;
            margin-top: 20px;
          }
          
          .form-buttons button {
            width: 100%;
            padding: 12px 20px;
            font-size: 14px;
          }
          
          .file-drop-area-glass {
            padding: 20px;
            font-size: 14px;
          }
          
          .file-drop-area-glass svg {
            width: 16px;
            height: 16px;
          }
        }
        
        @media (max-width: 480px) {
          .paper-modal-box {
            margin: 12px;
            max-width: calc(100% - 24px);
            border-radius: 12px;
          }
          
          .paper-custom-header {
            padding: 12px;
          }
          
          .paper-custom-header h2 {
            font-size: 16px;
          }
          
          .paper-custom-header p {
            font-size: 13px;
          }
          
          .icon-badge {
            width: 40px;
            height: 40px;
            margin-bottom: 8px;
          }
          
          .form-glass {
            padding: 12px;
          }
          
          .form-grid {
            gap: 10px;
          }
          
          .file-drop-area-glass {
            padding: 16px;
            font-size: 13px;
          }
          
          .file-drop-area-glass svg {
            width: 14px;
            height: 14px;
          }
          
          .form-buttons button {
            padding: 10px 16px;
            font-size: 13px;
          }
        }
      `}</style>
      <div className="paper-custom-header">
        <div className="icon-badge"><Search size={24} color="#06b6d4" /></div>
        <h2>Upload Exam Asset</h2>
        <p>Onboard new examination papers for AI evaluation.</p>
      </div>
      <form onSubmit={handleSubmit} className="form-glass">
        <div className="form-grid">
          <Select
            label="Academic Class"
            name="className"
            value={form.className}
            onChange={handleChange}
            placeholder="Select Grade"
            required
            options={classes.map(cls => ({
              value: cls._id,
              label: cls.name
            }))}
          />

          <Select
            label="Subject Label"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Select Domain"
            required
            disabled={!form.className}
            options={subjects.map(subject => ({
              value: subject,
              label: subject
            }))}
          />

          <Select
            label="Exam Category"
            name="examType"
            value={form.examType}
            onChange={handleChange}
            placeholder="Select Type"
            required
            options={["Unit Test", "Half Yearly", "Annual"]}
          />

          <Input
            label="Academic Year"
            name="year"
            type="number"
            value={form.year}
            onChange={handleChange}
            placeholder="2026"
            required
          />

          <Select
            label="Total Marks"
            name="marks"
            value={form.marks}
            onChange={handleChange}
            placeholder="Select Marks"
            required
            options={[
              { value: "20", label: "20 Marks" },
              { value: "30", label: "30 Marks" },
              { value: "50", label: "50 Marks" },
              { value: "80", label: "80 Marks" },
              { value: "100", label: "100 Marks" }
            ]}
          />

          <Select
            label="Exam Duration"
            name="duration"
            value={form.duration}
            onChange={handleChange}
            placeholder="Select Duration"
            required
            options={[
              { value: "30 mins", label: "30 Minutes" },
              { value: "1 hour", label: "1 Hour" },
              { value: "2 hours", label: "2 Hours" },
              { value: "3 hours", label: "3 Hours" }
            ]}
          />
        </div>

        <div className="input-group">
          <label>Question Paper Document (PDF)</label>
          <div className="file-upload-wrapper-glass scanning-effect">
            <input
              type="file"
              onChange={handleFileChange}
              required
              id="paper-file-ultra"
              className="input-field-glass hidden-file-input"
            />
            <label htmlFor="paper-file-ultra" className="file-drop-area-glass">
              <Upload size={18} />
              <span>{form.file ? form.file.name : "Securely upload exam file..."}</span>
            </label>
          </div>
        </div>

        <div className="form-buttons">
          <Button 
            type="submit" 
            shimmer 
            style={{ background: 'var(--accent-primary)' }}
          >
            <CheckCircle size={18} /> Save Assessment
          </Button>

          <Button 
            variant="primary" 
            onClick={onClose}
            className="cancel-glass-btn"
            style={{ background: 'var(--accent-primary)' }}
          >
            Cancel
          </Button>
        </div>
      </form>

      <style>{`
        .paper-modal-box {
          width: 580px;
          padding: 0;
          overflow: hidden;
        }
        .paper-custom-header {
          padding: 30px 40px 20px;
          text-align: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        .paper-custom-header .icon-badge {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: rgba(6, 182, 212, 0.1);
          border: 1px solid rgba(6, 182, 212, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 15px;
          box-shadow: 0 0 20px rgba(6, 182, 212, 0.2);
        }
        .paper-custom-header h2 {
          font-size: 22px;
          font-weight: 700;
          color: #fff;
          margin-bottom: 8px;
        }
        .paper-custom-header p {
          color: var(--text-dim);
          font-size: 14px;
        }
        .form-glass {
          padding: 20px 40px 40px;
        }
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          width: 100%;
          margin-bottom: 20px;
        }
        .hidden-file-input { display: none; }
        .file-drop-area-glass {
           display: flex;
           align-items: center;
           gap: 12px;
           background: rgba(255, 255, 255, 0.03);
           border: 1px dashed rgba(255, 255, 255, 0.2);
           border-radius: 16px;
           padding: 18px;
           cursor: pointer;
           transition: all 0.3s ease;
           color: var(--text-dim);
           font-size: 14px;
           width: 100%;
        }
        .file-drop-area-glass:hover {
           background: rgba(6, 182, 212, 0.05);
           border-color: #06b6d4;
           color: #fff;
        }
        .form-buttons {
          display: flex;
          gap: 15px;
          margin-top: 15px;
        }
        .form-buttons button {
           flex: 1;
           display: flex;
           align-items: center;
           justify-content: center;
           gap: 10px;
        }
      `}</style>
    </Modal>
  );
}