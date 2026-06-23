/* eslint-disable no-unused-vars */
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardMap from '../../components/map/DashboardMap.jsx';
import BarChart from '../../components/charts/BarChart.jsx';
import PieChart from '../../components/charts/PieChart.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import { RayonModal, MahallaModal } from '../../components/ui/Modals.jsx';
import { logoutUser } from '../../services/authService';
import { getAholiVaBandlik, getInfratuzilma,saveAreaToDatabase } from '../../services/mahallaService';
import './Dashboard.scss';

const CyberPanel = ({ children, title, icon }) => (
    <div className="cyber-panel">
        {title && (
            <div className="panel-header">
                <span className="icon">{icon}</span>
                <h2>{title}</h2>
            </div>
        )}
        <div className="panel-content">
            {children}
        </div>
    </div>
);

const Dashboard = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [savedAreas, setSavedAreas] = useState([]);
    const [infraData, setInfraData] = useState(null);
    const [activeDrawType, setActiveDrawType] = useState(null);
    const [tempCoords, setTempCoords] = useState(null);
    const [modals, setModals] = useState({ rayon: false, mahalla: false });

    const [isAILoading, setIsAILoading] = useState(false);
    const [aiResult, setAiResult] = useState(null);

    // YANGI: Audit tugmasi bosilganda saqlanadigan state
    const [activeAudit, setActiveAudit] = useState(null);

    const drawRef = useRef(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [avb, infra] = await Promise.all([
                    getAholiVaBandlik(),
                    getInfratuzilma()
                ]);

                const safeAvbData = Array.isArray(avb) ? avb : (avb?.results || []);
                setSavedAreas(safeAvbData);

                const safeInfra = Array.isArray(infra) ? infra[0] : (infra?.results?.[0] || infra);
                setInfraData(safeInfra || null);

                if (safeInfra && (safeInfra.ai_tavsiya || safeInfra.ai_recommendation)) {
                    setAiResult({
                        desc: safeInfra.ai_tavsiya || safeInfra.ai_recommendation,
                        income: safeInfra.kutilayotgan_daromad || '85 млн UZS',
                        jobs: safeInfra.ish_orni || '6'
                    });
                }

            } catch (error) {
                setSavedAreas([]);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handlePolygonComplete = (coords) => {
        if (!activeDrawType) return;
        setTempCoords(coords);
        if (activeDrawType === 'rayon') setModals({ ...modals, rayon: true });
        if (activeDrawType === 'mahalla') setModals({ ...modals, mahalla: true });
        setActiveDrawType(null);
    };

    const handleSaveArea = (data) => {
        setSavedAreas(prev => [...prev, data]);
    };

    const handleGenerateAI = () => {
        setIsAILoading(true);
        setTimeout(() => {
            setAiResult({
                desc: "Комплекс выращивания помидоров и огурцов методом современной гидропоники. Оптимально для текущего климата и плотности.",
                income: "120 млн UZS",
                jobs: "12"
            });
            setIsAILoading(false);
        }, 2000);
    };

    // YANGI: Jadvalni Auditga qarab filtrlash mantiqiy qismi
    // Tuman nomini qidiruvchi yordamchi funksiya
    const getRegionName = (item) => {
        if (!item) return "";
        const parent = item.tuman || item.parentRegion || item.region;
        if (parent) return parent.toString().toLowerCase().trim();
        return (item.name || item.mahalla || "").toString().toLowerCase().trim();
    };

    // YANGILANGAN FILTR: Audit qilingan Tuman va unga tegishli barcha mahallalarni chiqaradi
    const tableDataToDisplay = savedAreas.filter(area => {
        if (!activeAudit) return true;

        const targetRegion = getRegionName(activeAudit);
        const areaRegion = getRegionName(area);

        return areaRegion === targetRegion;
    });

    return (
        <div className="dashboard-layout">
            <header className="top-header">
                <div className="brand">
                    <div className="logo">SM</div>
                    <div className="title-wrapper">
                        <h1>Цифровая платформа</h1>
                        <span>Intelligent District Cockpit</span>
                    </div>
                </div>

                <div className="actions">
                    <div className="live-status">
                        <div className="dot"></div>
                        <span>LIVE API</span>
                    </div>
                    <button onClick={() => { logoutUser(); navigate('/login'); }} className="logout-btn">
                        Выход
                    </button>
                </div>
            </header>

            <div className="main-grid">
                <div className="col-3">
                    <div className="h-22">
                        <CyberPanel title="Население" icon="👥">
                            <div className="stats-grid">
                                <div className="stat-item">
                                    <span className="label">Общее</span>
                                    <span className="value c-blue">8 800</span>
                                </div>
                                <div className="stat-item">
                                    <span className="label">Семей</span>
                                    <span className="value c-green">2 200</span>
                                </div>
                                <div className="stat-item">
                                    <span className="label">Занятые</span>
                                    <span className="value c-blue-dark">4 280</span>
                                </div>
                                <div className="stat-item">
                                    <span className="label">Безработные</span>
                                    <span className="value c-red">400</span>
                                </div>
                            </div>
                        </CyberPanel>
                    </div>

                    <div className="h-38">
                        <CyberPanel title="Благосостояние" icon="⏱">
                            <div className="pie-wrapper">
                                <PieChart />
                            </div>
                        </CyberPanel>
                    </div>

                    <div className="h-40">
                        <CyberPanel title="По Секторам" icon="📊">
                            <div className="chart-wrapper">
                                <BarChart />
                            </div>
                        </CyberPanel>
                    </div>
                </div>

                <div className="col-6">
                    <div className="map-nav">
                        <span className="nav-title">НАВИГАЦИЯ</span>
                        <div className="nav-actions">
                            <button
                                onClick={() => setActiveDrawType('rayon')}
                                className={`nav-btn ${activeDrawType === 'rayon' ? 'btn-cyan active' : 'btn-cyan'}`}
                            >
                                + Район
                            </button>
                            <button
                                onClick={() => setActiveDrawType('mahalla')}
                                className={`nav-btn ${activeDrawType === 'mahalla' ? 'btn-green active' : 'btn-green'}`}
                            >
                                + Махалля
                            </button>
                        </div>
                    </div>

                    <div className="map-wrapper h-55">
                        <DashboardMap
                            onPolygonComplete={handlePolygonComplete}
                            savedAreas={savedAreas}
                            activeDrawType={activeDrawType}
                            drawRef={drawRef}
                            activeAudit={activeAudit} // <-- YANGI: Audit state xaritaga berildi
                        />
                        {activeDrawType && (
                            <div className="draw-status" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', padding: '0.5rem 1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div className="ping"></div>
                                    <span>Рисование активно</span>

                                    <button
                                        onClick={() => drawRef.current && drawRef.current()}
                                        style={{ background: 'rgba(16, 185, 129, 0.2)', border: '1px solid #10b981', color: '#10b981', fontWeight: 'bold', cursor: 'pointer', marginLeft: '10px', padding: '4px 10px', borderRadius: '4px', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                                    >
                                        ✅ Завершить
                                    </button>

                                    <button onClick={() => setActiveDrawType(null)} style={{ background: 'transparent', border: 'none', color: '#f43f5e', fontWeight: 'bold', cursor: 'pointer', marginLeft: '5px', fontSize: '9px', textTransform: 'uppercase' }}>✖ Отмена</button>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="h-45">
                        <CyberPanel title="Список Территорий" icon="📋">
                            {/* Jadval chetidagi hoshiyani to'liq uzaytirish */}
                            <div className="table-wrapper" style={{ margin: 0, width: '100%', height: '100%' }}>
                                <DataTable
                                    data={tableDataToDisplay} // <-- YANGI: Filtr qilingan data berildi
                                    loading={loading}
                                    onAudit={(item) => setActiveAudit(item)} // <-- YANGI: Audit bosilganda ishlaydi
                                    activeAudit={activeAudit} // <-- YANGI: Jadvalga Audit state berildi
                                    clearAudit={() => setActiveAudit(null)} // <-- YANGI: Sbrosit qilish funksiyasi
                                />
                            </div>
                        </CyberPanel>
                    </div>
                </div>

                <div className="col-3">
                    <div className="h-22">
                        <CyberPanel title="Инфраструктура" icon="🏢">
                            <div className="flex-between">
                                <span className="stat-row-label">Плотность</span>
                                <span className="stat-row-value">{infraData?.zichlik || 358} <span className="stat-row-unit">чел/км²</span></span>
                            </div>
                            <div className="flex-between">
                                <span className="stat-row-label">Орошаемые земли</span>
                                <span className="stat-row-value c-cyan">{infraData?.sugoriladigan_yerlar || 930} <span className="stat-row-unit">га</span></span>
                            </div>
                        </CyberPanel>
                    </div>

                    <div className="h-43">
                        <CyberPanel title="Состояние" icon="⚡">
                            <div className="info-list">
                                <div className="info-item border-yellow">
                                    <div className="line bg-yellow"></div>
                                    <div className="icon c-yellow">⚠</div>
                                    <div className="info-details">
                                        <span className="title">Перебои энергии</span>
                                        <span className="desc">{infraData?.elektr_uzilish || 23} раза / год</span>
                                    </div>
                                </div>
                                <div className="info-item border-green">
                                    <div className="line bg-green"></div>
                                    <div className="icon c-green">🛣</div>
                                    <div className="info-details">
                                        <span className="title">Асфальт. дороги</span>
                                        <span className="desc">{infraData?.asfalt_yollar || '49%'}</span>
                                    </div>
                                </div>
                                <div className="info-item border-cyan">
                                    <div className="line bg-cyan"></div>
                                    <div className="icon c-cyan">📡</div>
                                    <div className="info-details">
                                        <span className="title">Интернет</span>
                                        <span className="desc">{infraData?.internet || '4G / 25 Мбит/с'}</span>
                                    </div>
                                </div>
                            </div>
                        </CyberPanel>
                    </div>

                    <div className="h-35">
                        <CyberPanel title="Рекомендации ИИ" icon="🤖">
                            <div className="ai-box">
                                <p className="ai-desc">
                                    ИИ выбирает подходящий бизнес-проект по инфраструктурному профилю махалли.
                                </p>

                                {aiResult ? (
                                    <div style={{ background: '#0f172a', border: '1px solid rgba(99, 102, 241, 0.5)', padding: '0.5rem', borderRadius: '0.25rem', flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
                                        <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: '#6366f1' }}></div>
                                        <h3 style={{ color: '#00e5ff', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '4px' }}>Анализ завершен:</h3>
                                        <p style={{ color: '#cbd5e1', fontSize: '9px', lineHeight: '1.4' }}>{aiResult.desc}</p>

                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', borderTop: '1px solid #1e293b', paddingTop: '4px' }}>
                                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                                <span style={{ color: '#64748b', fontSize: '7px', textTransform: 'uppercase' }}>Ожид. доход</span>
                                                <span style={{ color: '#10b981', fontSize: '10px', fontWeight: 'bold' }}>{aiResult.income}</span>
                                            </div>
                                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                                <span style={{ color: '#64748b', fontSize: '7px', textTransform: 'uppercase' }}>Раб. места</span>
                                                <span style={{ color: '#00e5ff', fontSize: '10px', fontWeight: 'bold' }}>{aiResult.jobs}</span>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="ai-action" style={{ cursor: isAILoading ? 'default' : 'pointer' }} onClick={!isAILoading ? handleGenerateAI : undefined}>
                                        {isAILoading ? (
                                            <div style={{ width: '24px', height: '24px', border: '3px solid #6366f1', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin-slow 1s linear infinite' }}></div>
                                        ) : (
                                            <div className="icon">🔍</div>
                                        )}
                                        <button className="ai-btn" disabled={isAILoading}>
                                            {isAILoading ? 'Идет Анализ...' : 'Подобрать идею'}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </CyberPanel>
                    </div>
                </div>
            </div>

            <RayonModal isOpen={modals.rayon} onClose={() => setModals({ ...modals, rayon: false })} onSave={handleSaveArea} polygonCoords={tempCoords} />
            <MahallaModal isOpen={modals.mahalla} onClose={() => setModals({ ...modals, mahalla: false })} onSave={handleSaveArea} polygonCoords={tempCoords} />
        </div>
    );
};

export default Dashboard;