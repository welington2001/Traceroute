import React, { useRef } from 'react';
import './StepUpload.css';

const StepUpload = ({ file, onUpload, onClear }) => {
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            onUpload(e.target.files[0]);
        }
    };

    const triggerUpload = () => {
        fileInputRef.current.click();
    };

    return (
        <div className="step-upload">
            <h3 className="step-title">Planta Baixa</h3>
            <p className="step-subtitle">Importe a planta do seu local para melhor precisão (Opcional).</p>

            {!file ? (
                <div className="upload-zone" onClick={triggerUpload}>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*,.pdf"
                        style={{ display: 'none' }}
                    />
                    <div className="upload-icon">📂</div>
                    <p className="upload-text">Clique para fazer upload ou arraste o arquivo aqui</p>
                    <p className="upload-hint">Suporta JPG, PNG, PDF</p>
                </div>
            ) : (
                <div className="file-preview">
                    <div className="file-icon">📄</div>
                    <div className="file-info">
                        <span className="file-name">{file.name}</span>
                        <span className="file-size">{(file.size / 1024).toFixed(2)} KB</span>
                    </div>
                    <button className="btn-remove" onClick={onClear}>❌</button>
                </div>
            )}
        </div>
    );
};

export default StepUpload;
