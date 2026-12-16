'use client'
import api from "@/lib/axios/axios-server";
import Container from "@/components/admin_globals/container";
function Dashboard() {

  const handleProduct = async () => {
    const response = await api.get(
      "/api/general_apis/product/"
    );

    console.log("Products response:", response.data);
  };

  return (
    <Container>
      <h1>Dashboard</h1>

      <button onClick={handleProduct}>
        Product
      </button>
    </Container>
  );
}

export default Dashboard;
