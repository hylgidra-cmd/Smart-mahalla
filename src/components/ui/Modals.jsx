import React from 'react';
import './Modals.scss';

export const CyberModal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
        <div className="modal-overlay">
            <div className="cyber-modal">
                <div className="corner tl"></div>
                <div className="corner tr"></div>
                <div className="corner bl"></div>
                <div className="corner br"></div>

                <div className="modal-header">
                    <div className="modal-title-box">
                        <div className="modal-line"></div>
                        <h2>{title}</h2>
                    </div>
                    <button onClick={onClose} className="close-btn">&times;</button>
                </div>

                <div className="modal-body custom-scrollbar">
                    {children}
                </div>
            </div>
        </div>
    );
};

export const RayonModal = ({ isOpen, onClose, onSave, polygonCoords }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        onSave({
            id: `RYN-${Date.now().toString().slice(-4)}`,
            type: 'Tuman',
            name: formData.get('name'),
            region: formData.get('region'),
            coords: polygonCoords
        });
        onClose();
    };

    return (
        <CyberModal isOpen={isOpen} onClose={onClose} title="Создать Район">
            <form onSubmit={handleSubmit} className="cyber-form">
                <div className="form-group">
                    <label>Название района</label>
                    <input name="name" required />
                </div>
                <div className="form-group">
                    <label>Регион (Область)</label>
                    <input name="region" required />
                </div>
                <div className="form-group">
                    <label className="c-yellow">Координаты полигона</label>
                    <textarea readOnly value={JSON.stringify(polygonCoords)} className="ta-yellow" />
                </div>
                <div className="form-actions">
                    <button type="button" onClick={onClose} className="btn-cancel">Отмена</button>
                    <button type="submit" className="btn-save">Сохранить</button>
                </div>
            </form>
        </CyberModal>
    );
};

export const MahallaModal = ({ isOpen, onClose, onSave, polygonCoords }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        onSave({
            id: `MHL-${Date.now().toString().slice(-4)}`,
            type: 'Mahalla',
            name: formData.get('name'),
            parentRegion: formData.get('parentRegion'),
            population: formData.get('population'),
            coords: polygonCoords
        });
        onClose();
    };

    return (
        <CyberModal isOpen={isOpen} onClose={onClose} title="Создать Махаллю">
            <form onSubmit={handleSubmit} className="cyber-form">
                <div className="grid-2">
                    <div className="form-group">
                        <label>Название МФЙ</label>
                        <input name="name" required />
                    </div>
                    <div className="form-group">
                        <label>Район</label>
                        <input name="parentRegion" required />
                    </div>
                </div>

                <div className="sub-box">
                    <div className="sub-line"></div>
                    <div className="grid-2" style={{ marginLeft: '0.5rem' }}>
                        <div className="form-group">
                            <label className="c-gray">Население</label>
                            <input type="number" name="population" required style={{ background: '#020617' }} />
                        </div>
                        <div className="form-group">
                            <label className="c-gray">Число семей</label>
                            <input type="number" name="families" required style={{ background: '#020617' }} />
                        </div>
                    </div>
                </div>

                <div className="form-group">
                    <label className="c-yellow">Границы (JSON)</label>
                    <textarea readOnly value={JSON.stringify(polygonCoords)} className="ta-yellow" />
                </div>

                <div className="form-actions">
                    <button type="button" onClick={onClose} className="btn-cancel">Отмена</button>
                    <button type="submit" className="btn-save">Сохранить</button>
                </div>
            </form>
        </CyberModal>
    );
};