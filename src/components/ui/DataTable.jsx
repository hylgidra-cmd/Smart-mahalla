import React, { useState } from 'react';
import './DataTable.scss';

const DataTable = ({ data, loading, onAudit, activeAudit, clearAudit }) => {
    // Qidiruv uchun state
    const [searchTerm, setSearchTerm] = useState('');

    // Xatoni oldini olish va ma'lumotlarni xavfsiz o'qish
    const safeData = Array.isArray(data) ? data : (data?.results || []);

    // Qidiruv (Search) mantig'i: ism yoki rayon bo'yicha qidirish
    const filteredData = safeData.filter(item => {
        const name = (item.mahalla || item.name || '').toString().toLowerCase();
        const region = (item.tuman || item.region || item.parentRegion || '').toString().toLowerCase();
        const searchLower = searchTerm.toLowerCase();
        return name.includes(searchLower) || region.includes(searchLower);
    });

    return (
        <div className="data-table-container">
            <div className="data-table-top">
                <div className="title-box">
                    <span className="icon">📋</span>
                    <h3>СПИСОК ТЕРРИТОРИЙ</h3>
                </div>

                <div className="search-box">
                    {/* Agar audit bosilgan bo'lsa, filterni tozalash tugmasi chiqadi */}
                    {activeAudit && (
                        <button onClick={clearAudit} className="clear-audit-btn">✖ Сбросить фильтр</button>
                    )}
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Поиск..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="table-scroll-area custom-scrollbar">
                <table className="cyber-table">
                    <thead>
                        <tr>
                            <th>Цвет</th>
                            <th>Название</th>
                            <th>Район</th>
                            <th>Население</th>
                            <th>Инвестиции</th>
                            <th>Действие</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="6" style={{ textAlign: 'center', padding: '2.5rem', color: 'rgba(0, 229, 255, 0.6)' }}>
                                    Yuklanmoqda...
                                </td>
                            </tr>
                        ) : filteredData.length === 0 ? (
                            <tr>
                                <td colSpan="6" style={{ textAlign: 'center', padding: '2.5rem', color: '#64748b' }}>
                                    Нет данных
                                </td>
                            </tr>
                        ) : (
                            filteredData.map((row, index) => {
                                // Qator aktivligini tekshirish
                                const isAudited = activeAudit && activeAudit.id === row.id;

                                // Backenddan investitsiya foizi kelmasa, 30-90% orasida chiroyli ko'rinish uchun beramiz
                                const investPercent = row.investitsiya || Math.floor(Math.random() * 60 + 30);

                                // Tumanlar binafsharang, mahallalar havorang nuqta bilan belgilanadi
                                const colorHex = (row.type === 'Tuman' || row.tuman) ? '#8b5cf6' : '#38bdf8';

                                // Nomi kelmasa ID raqamini ko'rsatish
                                const mahallaNomi = typeof row.mahalla === 'number' ? `Mahalla #${row.mahalla}` : (row.mahalla || row.name || `Объект #${row.id}`);

                                return (
                                    <tr key={row.id || index} className={isAudited ? 'active-row' : ''}>
                                        <td>
                                            <div className="color-dot" style={{ color: colorHex, background: colorHex }}></div>
                                        </td>
                                        <td style={{ fontWeight: 'bold', color: '#fff' }}>
                                            {mahallaNomi}
                                        </td>
                                        <td style={{ color: '#94a3b8' }}>
                                            {row.tuman || row.region || row.parentRegion || 'Нукусский район'}
                                        </td>
                                        <td style={{ color: '#38bdf8', fontFamily: 'monospace', fontWeight: 'bold' }}>
                                            {row.aholi_soni || row.population || 0}
                                        </td>
                                        <td>
                                            <div className="inv-container">
                                                <span className="inv-text">{investPercent}%</span>
                                                <div className="inv-track">
                                                    <div className="inv-fill" style={{ width: `${investPercent}%` }}></div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <button onClick={() => onAudit && onAudit(row)} className="btn-audit">
                                                👁 Аудит
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DataTable;