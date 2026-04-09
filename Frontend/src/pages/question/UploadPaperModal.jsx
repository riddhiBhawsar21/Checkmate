import React, { useState, useEffect } from "react";
import { X, Upload, BookOpen, Calendar, Clock, Award, FileCheck, AlertCircle, CheckCircle } from "lucide-react";
import axios from "axios";

const examTypes = [
  { value: "unit-test", label: "Unit Test" },
  { value: "half-yearly", label: "Half Yearly" },
  { value: "annual", label: "Annual" },
  { value: "midterm", label: "Mid Term" },
  { value: "final", label: "Final Exam" },
  { value: "preboard", label: "Pre Board" },
  { value: "other", label: "Other" }
];


export default function UploadPaperModal({ open, onClose, onSave, editData }) {
  const [formData, setFormData] = useState({
    className: editData?.class?._id || editData?.className || "",
    subject: editData?.subject || "",
    examType: editData?.examType || "",
    year: editData?.year?.toString() || new Date().getFullYear().toString(),
    marks: editData?.totalMarks?.toString() || "",
    duration: editData?.duration || "",
    file: null,
  });

  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load classes from backend
  useEffect(() => {
    const loadClasses = async () => {
      try {
        const token = localStorage.getItem("token");
        const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
        const response = await axios.get(`${API_URL}/classes`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {}
        });
        setClasses(response.data.data || response.data || []);
      } catch (error) {
        console.error("Error loading classes:", error);
        // Fallback to hardcoded classes if API fails
        setClasses(["Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"]);
      }
    };
    loadClasses();
  }, []);

  // Load subjects when class changes
  useEffect(() => {
    if (formData.className) {
      const loadSubjects = async () => {
        try {
          const token = localStorage.getItem("token");
          const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
          
          // Find the selected class to get its subjects
          const classResponse = await axios.get(`${API_URL}/classes`, {
            headers: token ? { Authorization: `Bearer ${token}` } : {}
          });
          const classData = classResponse.data.data || classResponse.data || [];
          const selectedClass = classData.find(cls => 
            cls._id === formData.className || cls.name === formData.className
          );
          
          if (selectedClass && selectedClass.subjects) {
            setSubjects(selectedClass.subjects);
          } else {
            // Fallback subjects
            setSubjects(["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "English", "History", "Geography"]);
          }
        } catch (error) {
          console.error("Error loading subjects:", error);
          // Fallback subjects
          setSubjects(["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "English", "History", "Geography"]);
        }
      };
      loadSubjects();
    }
  }, [formData.className]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type (PDF, DOC, DOCX)
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowedTypes.includes(file.type)) {
        setErrors(prev => ({ ...prev, file: "Please upload a PDF or Word document" }));
        return;
      }
      
      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, file: "File size must be less than 10MB" }));
        return;
      }

      setFormData(prev => ({ ...prev, file }));
      setErrors(prev => ({ ...prev, file: "" }));
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      handleFileChange({ target: { files: [file] } });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.className) {
      newErrors.className = "Class is required";
    }
    
    if (!formData.subject) {
      newErrors.subject = "Subject is required";
    }
    
    if (!formData.examType) {
      newErrors.examType = "Exam type is required";
    }
    
    if (!formData.year) {
      newErrors.year = "Year is required";
    }
    
    if (!formData.marks || formData.marks <= 0) {
      newErrors.marks = "Valid marks are required";
    }
    
    if (!formData.duration) {
      newErrors.duration = "Duration is required";
    }
    
    if (!formData.file && !editData) {
      newErrors.file = "File is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      try {
        await onSave(formData, editData?._id);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const removeFile = () => {
    setFormData(prev => ({ ...prev, file: null }));
  };

  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={(e) => {
      // Close modal only if clicking on the overlay (outside modal content)
      if (e.target === e.currentTarget) {
        onClose();
      }
    }}>
      <div className="paper-modal-box ultra-glass" style={{
        maxWidth: "800px",
        width: "90%",
        maxHeight: "90vh",
        overflow: "hidden",
        animation: "modalSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
      }} onClick={(e) => {
        // Prevent closing when clicking inside the modal
        e.stopPropagation();
      }}>
        {/* Header */}
        <div className="paper-custom-header" style={{
          background: "linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1))",
          borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
          padding: "24px",
          position: "relative",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", justifyContent: "center" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 8px 25px rgba(99, 102, 241, 0.3)",
              }}
            >
              <Upload size={24} color="white" />
            </div>
            <div>
              <h3 style={{ 
                margin: 0, 
                fontSize: "20px", 
                fontWeight: "700",
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}>
                {editData ? "Edit Question Paper" : "Upload Question Paper"}
              </h3>
              <p style={{ margin: 0, fontSize: "14px", color: "var(--text-dim)", marginTop: "4px" }}>
                {editData ? "Update question paper details" : "Submit examination paper for evaluation"}
              </p>
            </div>
          </div>
          
          {/* Close Button - Top Right */}
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              color: "var(--text-dim)",
              cursor: "pointer",
              padding: "10px",
              borderRadius: "10px",
              transition: "all 0.3s ease",
              width: "40px",
              height: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(239, 68, 68, 0.1)";
              e.target.style.borderColor = "rgba(239, 68, 68, 0.3)";
              e.target.style.color = "#ef4444";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "rgba(255, 255, 255, 0.05)";
              e.target.style.borderColor = "rgba(255, 255, 255, 0.1)";
              e.target.style.color = "var(--text-dim)";
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="paper-form-content" style={{
          padding: "32px",
          maxHeight: "calc(90vh - 200px)",
          overflowY: "auto",
        }}>
          {/* Academic Details Section */}
          <div style={{ marginBottom: "32px" }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "20px",
              paddingBottom: "12px",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            }}>
              <div style={{
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                background: "linear-gradient(135deg, #22c55e, #16a34a)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
                <BookOpen size={16} color="white" />
              </div>
              <h4 style={{ margin: 0, fontSize: "16px", fontWeight: "600", color: "var(--text-main)" }}>
                Academic Details
              </h4>
            </div>
            
            <div className="form-grid" style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "20px",
            }}>
              <div className="form-group">
                <label style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "var(--text-main)",
                }}>
                  <BookOpen size={16} color="var(--accent-primary)" />
                  Class *
                </label>
                <select
                  name="className"
                  value={formData.className}
                  onChange={handleChange}
                  className="input-field-glass"
                  style={{
                    border: errors.className ? "1px solid #ef4444" : "",
                    boxShadow: errors.className ? "0 0 0 3px rgba(239, 68, 68, 0.1)" : "",
                  }}
                >
                  <option value="">Select Class</option>
                  {classes.map(cls => (
                    <option key={cls._id || cls} value={cls._id || cls}>{cls.name || cls}</option>
                  ))}
                </select>
                {errors.className && (
                  <div style={{
                    color: "#ef4444",
                    fontSize: "12px",
                    marginTop: "6px",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}>
                    <AlertCircle size={12} />
                    {errors.className}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "var(--text-main)",
                }}>
                  <BookOpen size={16} color="var(--accent-primary)" />
                  Subject *
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="input-field-glass"
                  style={{
                    border: errors.subject ? "1px solid #ef4444" : "",
                    boxShadow: errors.subject ? "0 0 0 3px rgba(239, 68, 68, 0.1)" : "",
                  }}
                >
                  <option value="">Select Subject</option>
                  {subjects.map(subject => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
                {errors.subject && (
                  <div style={{
                    color: "#ef4444",
                    fontSize: "12px",
                    marginTop: "6px",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}>
                    <AlertCircle size={12} />
                    {errors.subject}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "var(--text-main)",
                }}>
                  <Award size={16} color="var(--accent-primary)" />
                  Exam Type *
                </label>
                <select
                  name="examType"
                  value={formData.examType}
                  onChange={handleChange}
                  className="input-field-glass"
                  style={{
                    border: errors.examType ? "1px solid #ef4444" : "",
                    boxShadow: errors.examType ? "0 0 0 3px rgba(239, 68, 68, 0.1)" : "",
                  }}
                >
                  <option value="">Select Exam Type</option>
                  {examTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
                {errors.examType && (
                  <div style={{
                    color: "#ef4444",
                    fontSize: "12px",
                    marginTop: "6px",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}>
                    <AlertCircle size={12} />
                    {errors.examType}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "var(--text-main)",
                }}>
                  <Calendar size={16} color="var(--accent-primary)" />
                  Year *
                </label>
                <input
                  type="number"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  className="input-field-glass"
                  placeholder="Enter year"
                  min="2020"
                  max="2030"
                  style={{
                    border: errors.year ? "1px solid #ef4444" : "",
                    boxShadow: errors.year ? "0 0 0 3px rgba(239, 68, 68, 0.1)" : "",
                  }}
                />
                {errors.year && (
                  <div style={{
                    color: "#ef4444",
                    fontSize: "12px",
                    marginTop: "6px",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}>
                    <AlertCircle size={12} />
                    {errors.year}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "var(--text-main)",
                }}>
                  <Award size={16} color="var(--accent-primary)" />
                  Total Marks *
                </label>
                <input
                  type="number"
                  name="marks"
                  value={formData.marks}
                  onChange={handleChange}
                  className="input-field-glass"
                  placeholder="Enter total marks"
                  min="1"
                  style={{
                    border: errors.marks ? "1px solid #ef4444" : "",
                    boxShadow: errors.marks ? "0 0 0 3px rgba(239, 68, 68, 0.1)" : "",
                  }}
                />
                {errors.marks && (
                  <div style={{
                    color: "#ef4444",
                    fontSize: "12px",
                    marginTop: "6px",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}>
                    <AlertCircle size={12} />
                    {errors.marks}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "var(--text-main)",
                }}>
                  <Clock size={16} color="var(--accent-primary)" />
                  Duration *
                </label>
                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className="input-field-glass"
                  placeholder="Enter duration (e.g., 2 hours)"
                  style={{
                    border: errors.duration ? "1px solid #ef4444" : "",
                    boxShadow: errors.duration ? "0 0 0 3px rgba(239, 68, 68, 0.1)" : "",
                  }}
                />
                {errors.duration && (
                  <div style={{
                    color: "#ef4444",
                    fontSize: "12px",
                    marginTop: "6px",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}>
                    <AlertCircle size={12} />
                    {errors.duration}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* File Upload Section */}
          {!editData && (
            <div style={{ marginBottom: "32px" }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "20px",
                paddingBottom: "12px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
              }}>
                <div style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "8px",
                  background: "linear-gradient(135deg, #f59e0b, #f97316)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <Upload size={16} color="white" />
                </div>
                <h4 style={{ margin: 0, fontSize: "16px", fontWeight: "600", color: "var(--text-main)" }}>
                  Question Paper File
                </h4>
              </div>
              
              <div
                className={`file-upload-area ${dragActive ? "drag-active" : ""}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => document.getElementById("file-input").click()}
                style={{
                  border: errors.file 
                    ? "2px dashed #ef4444" 
                    : dragActive 
                    ? "2px dashed #6366f1" 
                    : "2px dashed rgba(255, 255, 255, 0.2)",
                  background: errors.file 
                    ? "rgba(239, 68, 68, 0.05)" 
                    : dragActive 
                    ? "rgba(99, 102, 241, 0.05)" 
                    : "rgba(255, 255, 255, 0.02)",
                  borderRadius: "16px",
                  padding: "40px",
                  textAlign: "center",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  if (!dragActive) {
                    e.target.style.borderColor = "rgba(99, 102, 241, 0.5)";
                    e.target.style.background = "rgba(99, 102, 241, 0.02)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!dragActive && !errors.file) {
                    e.target.style.borderColor = "rgba(255, 255, 255, 0.2)";
                    e.target.style.background = "rgba(255, 255, 255, 0.02)";
                  }
                }}
              >
                <input
                  id="file-input"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  style={{ display: "none" }}
                />
                
                {formData.file ? (
                  <div style={{ animation: "fadeIn 0.3s ease" }}>
                    <div
                      style={{
                        width: "80px",
                        height: "80px",
                        borderRadius: "16px",
                        background: "linear-gradient(135deg, #22c55e, #16a34a)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto 16px",
                        boxShadow: "0 8px 25px rgba(34, 197, 94, 0.3)",
                      }}
                    >
                      <FileCheck size={40} color="white" />
                    </div>
                    <div style={{ 
                      marginBottom: "8px", 
                      fontWeight: "600", 
                      fontSize: "16px",
                      color: "var(--text-main)",
                    }}>
                      {formData.file.name}
                    </div>
                    <div style={{ 
                      fontSize: "14px", 
                      color: "var(--text-dim)", 
                      marginBottom: "16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                    }}>
                      <CheckCircle size={16} color="#22c55e" />
                      {(formData.file.size / 1024 / 1024).toFixed(2)} MB • Ready to upload
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile();
                      }}
                      style={{
                        background: "rgba(239, 68, 68, 0.1)",
                        border: "1px solid rgba(239, 68, 68, 0.3)",
                        padding: "8px 16px",
                        borderRadius: "8px",
                        fontSize: "14px",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        fontWeight: "500",
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = "rgba(239, 68, 68, 0.2)";
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = "rgba(239, 68, 68, 0.1)";
                      }}
                    >
                      Remove File
                    </button>
                  </div>
                ) : (
                  <div>
                    <div
                      style={{
                        width: "80px",
                        height: "80px",
                        borderRadius: "16px",
                        background: "linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))",
                        border: "2px dashed rgba(255, 255, 255, 0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto 16px",
                      }}
                    >
                      <Upload size={40} color="var(--text-dim)" />
                    </div>
                    <div style={{ 
                      marginBottom: "8px", 
                      fontWeight: "600", 
                      fontSize: "16px",
                      color: "var(--text-main)",
                    }}>
                      Drop your question paper here
                    </div>
                    <div style={{ 
                      fontSize: "14px", 
                      color: "var(--text-dim)", 
                      marginBottom: "16px",
                    }}>
                      or click to browse files
                    </div>
                    <div style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "8px 16px",
                      background: "rgba(99, 102, 241, 0.1)",
                      border: "1px solid rgba(99, 102, 241, 0.3)",
                      borderRadius: "8px",
                      fontSize: "12px",
                      color: "#6366f1",
                      fontWeight: "500",
                    }}>
                      <FileCheck size={14} />
                      Supports PDF, DOC, DOCX (Max 10MB)
                    </div>
                  </div>
                )}
              </div>
              {errors.file && (
                <div style={{
                  color: "#ef4444",
                  fontSize: "12px",
                  marginTop: "6px",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}>
                  <AlertCircle size={12} />
                  {errors.file}
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div style={{
            display: "flex",
            gap: "16px",
            marginTop: "32px",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          }}>
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                flex: 1,
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
                border: "none",
                padding: "16px 24px",
                borderRadius: "12px",
                color: "white",
                fontWeight: "600",
                fontSize: "16px",
                cursor: isSubmitting ? "not-allowed" : "pointer",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                boxShadow: "0 8px 25px rgba(99, 102, 241, 0.3)",
                opacity: isSubmitting ? 0.7 : 1,
              }}
              onMouseEnter={(e) => {
                if (!isSubmitting) {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 12px 35px rgba(99, 102, 241, 0.4)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isSubmitting) {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 8px 25px rgba(99, 102, 241, 0.3)";
                }
              }}
            >
              {isSubmitting ? (
                <>
                  <div style={{
                    width: "16px",
                    height: "16px",
                    border: "2px solid rgba(255, 255, 255, 0.3)",
                    borderTop: "2px solid white",
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite",
                  }} />
                  {editData ? "Updating..." : "Uploading..."}
                </>
              ) : (
                <>
                  <CheckCircle size={20} />
                  {editData ? "Update Paper" : "Upload Paper"}
                </>
              )}
            </button>
            
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              style={{
                flex: 1,
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                padding: "16px 24px",
                borderRadius: "12px",
                color: "var(--text-main)",
                fontWeight: "600",
                fontSize: "16px",
                cursor: isSubmitting ? "not-allowed" : "pointer",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                opacity: isSubmitting ? 0.5 : 1,
              }}
              onMouseEnter={(e) => {
                if (!isSubmitting) {
                  e.target.style.background = "rgba(255, 255, 255, 0.1)";
                  e.target.style.borderColor = "rgba(255, 255, 255, 0.2)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isSubmitting) {
                  e.target.style.background = "rgba(255, 255, 255, 0.05)";
                  e.target.style.borderColor = "rgba(255, 255, 255, 0.1)";
                }
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}