import { useNavigate } from 'react-router-dom';

const MapEditor = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-slate-900 text-white p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-emerald-400">Xarita Tahrirchisi</h1>
                <button
                    onClick={() => navigate('/dashboard')}
                    className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded transition"
                >
                    Orqaga qaytish
                </button>
            </div>

            <div className="w-full h-[80vh] border-2 border-dashed border-slate-600 rounded-lg flex items-center justify-center text-slate-400 bg-slate-800">
                Bu yerda Leaflet xaritasi va chizish vositalari bo'ladi...
            </div>
        </div>
    );
};

export default MapEditor; // Xato aynan shu qator yo'qligidan chiqayotgan edi!