import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { updateSuccess } from "../redux/user/userSlice";
import PoemCarousel from "../components/PoemCarousel";

const DashboardUserComp = () => {
    const dispatch = useDispatch();
    const { currentUser } = useSelector((state) => state.user);

    const [poems, setPoems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [hasFetched, setHasFetched] = useState(false); // ✅ prevent double fetch

    useEffect(() => {
        const fetchPoems = async () => {
            if (!currentUser || hasFetched) return;

            console.log("📦 currentUser object:", currentUser);
            setHasFetched(true); // ✅ Run once
            setLoading(true);
            setError(null);

            try {
                let poemsData = [];

                if (currentUser.firstLogin) {
                    console.log("🧠 First login — using constraint-based recommendations");

                    const res = await axios.get(`/api/recommendations/${currentUser._id}`);
                    poemsData = res.data.poems || [];

                    // 🔁 Mark firstLogin complete
                    await axios.post("/api/auth/markFirstLoginComplete", {}, { withCredentials: true });
                    dispatch(updateSuccess({ ...currentUser, firstLogin: false }));
                } else {
                    console.log("💡 Returning user — using content-based recommendations");

                    const token = localStorage.getItem("token");
                    const res = await axios.get("/api/recommendations/recommended", {
                        headers: { Authorization: `Bearer ${token}` },
                    });

                    const recommendedPoems = res.data.filter(poem => poem.isRecommended);
                    poemsData = recommendedPoems.sort((a, b) => b.score - a.score);
                }

                setPoems(poemsData);
            } catch (err) {
                console.error("❌ Failed to fetch poems:", err);
                setError("Could not load poems.");
            } finally {
                setLoading(false);
            }
        };

        fetchPoems();
    }, [currentUser, hasFetched, dispatch]);

    return (
        <div className="min-h-screen flex flex-col items-center w-full" style={{ maxWidth: "1000px", margin: "0 auto", paddingBottom: "50px", borderRadius: "5px", marginBottom: "1px" }}>
            <h1 className="text-4xl font-bold text-center" style={{ background: "#9D8189", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginTop: "10px" }}>
                Your Feed
            </h1>

            {loading ? (
                <p className="text-gray-500">Loading poems...</p>
            ) : error ? (
                <p className="text-red-500">{error}</p>
            ) : poems.length > 0 ? (
                <PoemCarousel poems={poems} />
            ) : (
                <p className="text-gray-500">No recommended poems available.</p>
            )}
        </div>
    );
};

export default DashboardUserComp;
