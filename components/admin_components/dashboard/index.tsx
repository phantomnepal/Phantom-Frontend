'use client'
import api from "@/lib/axios/axios-server";

function Dashboard() {

  const handleProduct = async () => {
    const response = await api.get(
      "/api/general_apis/product/"
    );

    console.log("Products response:", response.data);
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <button onClick={handleProduct}>
        Product
      </button>
    </div>
  );
}

export default Dashboard;
